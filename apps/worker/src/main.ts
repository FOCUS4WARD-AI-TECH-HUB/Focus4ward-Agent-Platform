import type {
  AgentRiskTier,
  ApprovalDecision,
  RunStatus,
  Sensitivity,
} from "@f4w/contracts";
import {
  WorkflowRunCreatedSchema,
  WorkflowRunDecidedSchema,
} from "@f4w/contracts";
import {
  agentVersions,
  closeDatabase,
  db,
  eventInbox,
  workflowRuns,
} from "@f4w/db";
import {
  OutboxDispatcher,
  PgBossWorkflowEngine,
  WorkflowRunService,
} from "@f4w/runtime";
import { ApprovalRequestService } from "@f4w/approval-service";
import { PolicyEngineService } from "@f4w/policy-engine";
import { eq } from "drizzle-orm";

const localDatabaseUrl =
  "postgresql://f4w:f4w_dev_password@127.0.0.1:5433/f4w_dev";
const databaseUrl =
  process.env.DATABASE_URL ??
  (process.env.NODE_ENV === "production" ? undefined : localDatabaseUrl);

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required when NODE_ENV=production");
}

const pollIntervalMs = positiveInteger(
  "WORKER_POLL_INTERVAL_MS",
  process.env.WORKER_POLL_INTERVAL_MS,
  1_000,
);
const batchSize = positiveInteger(
  "OUTBOX_BATCH_SIZE",
  process.env.OUTBOX_BATCH_SIZE,
  25,
);
const approvalWindowMs = positiveInteger(
  "APPROVAL_WINDOW_MS",
  process.env.APPROVAL_WINDOW_MS,
  24 * 60 * 60 * 1000,
);

const engine = new PgBossWorkflowEngine(databaseUrl);
const dispatcher = new OutboxDispatcher(db, engine);
const runs = new WorkflowRunService(db);
const approvals = new ApprovalRequestService(db);
const policy = new PolicyEngineService();
let timer: NodeJS.Timeout | undefined;
let dispatching = false;
let stopping = false;

// A decided WAITING_FOR_APPROVAL run resumes into this state. EDITED is
// treated as an approval of the (edited) output; EXPIRED is treated as a
// rejection since the run cannot be left parked indefinitely.
const DECISION_NEXT_STATE: Record<ApprovalDecision, RunStatus> = {
  APPROVED: "APPROVED",
  EDITED: "APPROVED",
  REJECTED: "REJECTED",
  ESCALATED: "ESCALATED",
  EXPIRED: "REJECTED",
};

interface RunContext {
  state: RunStatus;
  agentId: string;
}

interface DailyBriefContext extends RunContext {
  riskTier: AgentRiskTier;
  eventType: string;
  source: string;
  sourceAccount: string;
  sensitivity: Sensitivity;
}

async function bootstrap(): Promise<void> {
  await engine.start();

  await engine.register("workflow.run.created", async (payload) => {
    const event = WorkflowRunCreatedSchema.parse(payload);
    await advanceRun(event.runId);
  });

  await engine.register("workflow.run.decided", async (payload) => {
    const event = WorkflowRunDecidedSchema.parse(payload);
    const nextState = DECISION_NEXT_STATE[event.decision];
    await runs.transition(
      event.runId,
      nextState,
      `APPROVAL_${event.decision}`,
      "worker:approval-decision",
    );
    if (nextState === "APPROVED") {
      await advanceRun(event.runId);
    }
  });

  await dispatchOnce();
  timer = setInterval(() => void dispatchOnce(), pollIntervalMs);

  log("worker.started", { pollIntervalMs, batchSize });
}

/** Routes a run to its agent-specific processor based on its current agent. */
async function advanceRun(runId: string): Promise<void> {
  const run = await loadRunContext(runId);

  if (
    run.agentId === "platform.synthetic-readiness" ||
    run.agentId.startsWith("integration.synthetic.")
  ) {
    await processSyntheticReadiness(runId, run);
  } else if (run.agentId === "a12-daily-brief") {
    await processDailyBrief(runId);
  } else {
    throw new Error(`No worker processor is registered for ${run.agentId}`);
  }
}

async function loadRunContext(runId: string): Promise<RunContext> {
  const [run] = await db
    .select({ state: workflowRuns.state, agentId: agentVersions.agentId })
    .from(workflowRuns)
    .innerJoin(
      agentVersions,
      eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
    )
    .where(eq(workflowRuns.runId, runId))
    .limit(1);

  if (!run) {
    throw new Error(`Workflow run ${runId} does not exist`);
  }

  return run;
}

async function loadDailyBriefContext(
  runId: string,
): Promise<DailyBriefContext> {
  const [run] = await db
    .select({
      state: workflowRuns.state,
      agentId: agentVersions.agentId,
      riskTier: workflowRuns.riskTier,
      eventType: eventInbox.eventType,
      source: eventInbox.source,
      sourceAccount: eventInbox.sourceAccount,
      sensitivity: eventInbox.sensitivity,
    })
    .from(workflowRuns)
    .innerJoin(
      agentVersions,
      eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
    )
    .innerJoin(eventInbox, eq(workflowRuns.eventId, eventInbox.eventId))
    .where(eq(workflowRuns.runId, runId))
    .limit(1);

  if (!run) {
    throw new Error(`Workflow run ${runId} does not exist`);
  }

  return run;
}

/**
 * A no-effect readiness check. TIER_1_OBSERVE_DRAFT with no real action
 * attempted, so it never goes through the policy engine's approval gate —
 * see docs/architecture/specification-conformance.md's "First vertical
 * slice" row.
 */
async function processSyntheticReadiness(
  runId: string,
  run: RunContext,
): Promise<void> {
  if (
    run.agentId !== "platform.synthetic-readiness" &&
    !run.agentId.startsWith("integration.synthetic.")
  ) {
    throw new Error(`No worker processor is registered for ${run.agentId}`);
  }

  const path = [
    ["RECEIVED", "VALIDATING", "SYNTHETIC_VALIDATE"],
    ["VALIDATING", "PROCESSING", "SYNTHETIC_PROCESS"],
    ["PROCESSING", "EXECUTING", "SYNTHETIC_EXECUTE_NO_EFFECT"],
    ["EXECUTING", "VERIFYING", "SYNTHETIC_VERIFY"],
    ["VERIFYING", "COMPLETED", "SYNTHETIC_COMPLETE"],
  ] as const;

  let current = run.state;
  if (current === "COMPLETED") {
    return;
  }

  for (const [expected, next, stepType] of path) {
    if (current !== expected) {
      continue;
    }
    await runs.transition(runId, next, stepType, "worker:synthetic-readiness");
    current = next;
  }

  if (current !== "COMPLETED") {
    throw new Error(
      `Synthetic readiness run ${runId} cannot resume from ${current}`,
    );
  }

  log("workflow.synthetic.completed", { runId });
}

/**
 * Sends a brief — a real external effect — so every PROCESSING run goes
 * through the policy engine first. A run that requires approval stops at
 * WAITING_FOR_APPROVAL here and resumes later via the "workflow.run.decided"
 * handler once a human decides.
 */
async function processDailyBrief(runId: string): Promise<void> {
  const run = await loadDailyBriefContext(runId);
  if (run.agentId !== "a12-daily-brief") {
    throw new Error(`No worker processor is registered for ${run.agentId}`);
  }

  let current = run.state;
  if (current === "COMPLETED") {
    return;
  }

  if (current === "RECEIVED") {
    await runs.transition(
      runId,
      "VALIDATING",
      "BRIEF_VALIDATE",
      "worker:daily-brief",
    );
    current = "VALIDATING";
  }

  if (current === "VALIDATING") {
    await runs.transition(
      runId,
      "PROCESSING",
      "BRIEF_GENERATE",
      "worker:daily-brief",
    );
    current = "PROCESSING";
  }

  if (current === "PROCESSING") {
    const decision = await policy.evaluatePolicy({
      eventType: run.eventType,
      sensitivity: run.sensitivity,
      source: run.source,
      sourceAccount: run.sourceAccount,
      riskTier: run.riskTier,
      context: { actionKind: "external_action" },
    });

    if (!decision.allowed) {
      await runs.transition(
        runId,
        "REJECTED",
        "BRIEF_POLICY_DENIED",
        "worker:policy-engine",
      );
      log("workflow.daily_brief.denied", { runId, reason: decision.reason });
      return;
    }

    if (decision.escalationRequired) {
      await runs.transition(
        runId,
        "ESCALATED",
        "BRIEF_ESCALATED",
        "worker:policy-engine",
      );
      log("workflow.daily_brief.escalated", { runId, reason: decision.reason });
      return;
    }

    if (decision.requiresApproval) {
      const requiredRole = decision.additionalContext?.requiredRole;
      await approvals.createRequest({
        runId,
        action: {
          connector: "mail",
          operation: "send_brief",
          target: run.sourceAccount,
          arguments: { eventType: run.eventType },
          source_revision: run.eventType,
          policy_version: decision.ruleId ?? "policy-engine",
        },
        contextRevision: decision.ruleId ?? "policy-engine",
        riskTier: run.riskTier,
        reason: decision.reason,
        requiredRole:
          typeof requiredRole === "string" ? requiredRole : undefined,
        expiresAt: new Date(Date.now() + approvalWindowMs),
      });
      await runs.transition(
        runId,
        "WAITING_FOR_APPROVAL",
        "BRIEF_AWAIT_APPROVAL",
        "worker:policy-engine",
      );
      log("workflow.daily_brief.awaiting_approval", {
        runId,
        reason: decision.reason,
      });
      return;
    }

    await runs.transition(
      runId,
      "EXECUTING",
      "BRIEF_DELIVER",
      "worker:daily-brief",
    );
    current = "EXECUTING";
  } else if (current === "APPROVED") {
    await runs.transition(
      runId,
      "EXECUTING",
      "BRIEF_DELIVER",
      "worker:daily-brief",
    );
    current = "EXECUTING";
  }

  if (current === "EXECUTING") {
    await runs.transition(
      runId,
      "VERIFYING",
      "BRIEF_VERIFY",
      "worker:daily-brief",
    );
    current = "VERIFYING";
  }

  if (current === "VERIFYING") {
    await runs.transition(
      runId,
      "COMPLETED",
      "BRIEF_COMPLETE",
      "worker:daily-brief",
    );
    current = "COMPLETED";
  }

  if (current !== "COMPLETED") {
    throw new Error(`Daily brief run ${runId} cannot resume from ${current}`);
  }

  log("workflow.daily_brief.completed", { runId });
}

async function dispatchOnce(): Promise<void> {
  if (dispatching || stopping) {
    return;
  }

  dispatching = true;
  try {
    const result = await dispatcher.dispatchBatch(batchSize);
    if (result.published > 0 || result.failed > 0) {
      log("outbox.dispatched", { ...result });
    }
  } catch (error) {
    log("outbox.dispatch_failed", { error: errorMessage(error) });
  } finally {
    dispatching = false;
  }
}

async function shutdown(signal: string): Promise<void> {
  if (stopping) {
    return;
  }
  stopping = true;
  if (timer) {
    clearInterval(timer);
  }
  log("worker.stopping", { signal });
  await engine.stop();
  await closeDatabase();
}

function positiveInteger(
  name: string,
  configured: string | undefined,
  fallback: number,
): number {
  const value = Number.parseInt(configured ?? String(fallback), 10);
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new Error(`${name} must be a positive integer`);
  }
  return value;
}

function log(event: string, detail: Record<string, unknown>): void {
  console.log(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      service: "f4w-worker",
      event,
      ...detail,
    }),
  );
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));

void bootstrap().catch(async (error: unknown) => {
  log("worker.start_failed", { error: errorMessage(error) });
  process.exitCode = 1;
  await shutdown("START_FAILURE");
});
