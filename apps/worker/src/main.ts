import type { ApprovalDecision, RunStatus } from "@f4w/contracts";
import {
  WorkflowRunCreatedSchema,
  WorkflowRunDecidedSchema,
} from "@f4w/contracts";
import { agentVersions, closeDatabase, db, workflowRuns } from "@f4w/db";
import {
  OutboxDispatcher,
  PgBossWorkflowEngine,
  WorkflowRunService,
} from "@f4w/runtime";
import { ApprovalRequestService } from "@f4w/approval-service";
import { PolicyEngineService } from "@f4w/policy-engine";
import { ActionExecutor, type ConnectorConfig } from "@f4w/connector-sdk";
import { SmtpMailConnector } from "@f4w/connectors-imap-smtp";
import {
  AgentRegistryService,
  AgentVersionService,
} from "@f4w/agent-registry";
import { AIGatewayService } from "@f4w/ai-gateway";
import { eq } from "drizzle-orm";
import { runAgent, type AgentRunnerDeps } from "./agent-runner";
import { buildAgentConfigs } from "./agent-configs";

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

const smtpHost = requiredInProduction("SMTP_HOST", "127.0.0.1");
const smtpPort = positiveInteger("SMTP_PORT", process.env.SMTP_PORT, 1025);
const smtpFrom = requiredInProduction("SMTP_FROM", "daily-brief@dev.local");
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const notificationRecipient = requiredInProduction(
  "AGENT_NOTIFICATION_EMAIL",
  "ops@dev.local",
);

const mailConnectorConfig: ConnectorConfig = {
  connectorId: "smtp-mail",
  provider: "smtp",
  environment: process.env.NODE_ENV ?? "development",
  config: {
    host: smtpHost,
    port: smtpPort,
    secure: process.env.SMTP_SECURE === "true",
    from: smtpFrom,
  },
  credentials:
    smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : {},
};

const engine = new PgBossWorkflowEngine(databaseUrl);
const dispatcher = new OutboxDispatcher(db, engine);
const runs = new WorkflowRunService(db);
const approvals = new ApprovalRequestService(db);
const policy = new PolicyEngineService();
const mailConnector = new SmtpMailConnector();
const actionExecutor = new ActionExecutor();
const agentRegistry = new AgentRegistryService(db);
const agentVersionService = new AgentVersionService(db);

// Every agent's copy is model-generated (see docs/adrs/0004-live-ai-gateway.md).
// Production fails closed without a key; locally the worker still starts, but
// each run fails at its model step and records why, rather than quietly
// emitting un-modelled output.
const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
if (!anthropicApiKey && process.env.NODE_ENV === "production") {
  throw new Error("ANTHROPIC_API_KEY is required when NODE_ENV=production");
}
const aiModel = process.env.AI_MODEL ?? "claude-sonnet-5";
const aiGateway = new AIGatewayService({
  defaultProvider: "anthropic",
  providers: anthropicApiKey
    ? { anthropic: { apiKey: anthropicApiKey, defaultModel: aiModel } }
    : undefined,
});
let timer: NodeJS.Timeout | undefined;
let dispatching = false;
let stopping = false;

const agentRunnerDeps: AgentRunnerDeps = {
  runs,
  policy,
  approvals,
  actionExecutor,
  mailConnector,
  mailConnectorConfig,
  agentRegistry,
  agentVersionService,
  aiGateway,
  aiModel,
  approvalWindowMs,
  notificationRecipient,
  log,
};
const agentConfigs = buildAgentConfigs();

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
    return;
  }

  const config = agentConfigs[run.agentId];
  if (!config) {
    throw new Error(`No worker processor is registered for ${run.agentId}`);
  }

  await runAgent(runId, config, agentRunnerDeps);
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

/** Falls back to a dev-safe default locally but fails closed in production. */
function requiredInProduction(name: string, devDefault: string): string {
  const value = process.env[name];
  if (value) {
    return value;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(`${name} is required when NODE_ENV=production`);
  }
  return devDefault;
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
