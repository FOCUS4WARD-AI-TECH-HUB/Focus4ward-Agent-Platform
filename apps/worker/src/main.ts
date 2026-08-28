import { WorkflowRunCreatedSchema } from "@f4w/contracts";
import { agentVersions, closeDatabase, db, workflowRuns } from "@f4w/db";
import {
  OutboxDispatcher,
  PgBossWorkflowEngine,
  WorkflowRunService,
} from "@f4w/runtime";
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

const engine = new PgBossWorkflowEngine(databaseUrl);
const dispatcher = new OutboxDispatcher(db, engine);
const runs = new WorkflowRunService(db);
let timer: NodeJS.Timeout | undefined;
let dispatching = false;
let stopping = false;

async function bootstrap(): Promise<void> {
  await engine.start();
  await engine.register("workflow.run.created", async (payload) => {
    const event = WorkflowRunCreatedSchema.parse(payload);
    const [run] = await db
      .select({ state: workflowRuns.state, agentId: agentVersions.agentId })
      .from(workflowRuns)
      .innerJoin(
        agentVersions,
        eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
      )
      .where(eq(workflowRuns.runId, event.runId))
      .limit(1);

    if (!run) {
      throw new Error(`Workflow run ${event.runId} does not exist`);
    }

    // Route to appropriate processor
    if (run.agentId === "platform.synthetic-readiness" || run.agentId.startsWith("integration.synthetic.")) {
      await processSyntheticReadiness(event.runId);
    } else if (run.agentId === "a12-daily-brief") {
      await processDailyBrief(event.runId);
    } else {
      throw new Error(`No worker processor is registered for ${run.agentId}`);
    }
  });

  await dispatchOnce();
  timer = setInterval(() => void dispatchOnce(), pollIntervalMs);

  log("worker.started", { pollIntervalMs, batchSize });
}

async function processSyntheticReadiness(runId: string): Promise<void> {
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

async function processDailyBrief(runId: string): Promise<void> {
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

  const path = [
    ["RECEIVED", "VALIDATING", "BRIEF_VALIDATE"],
    ["VALIDATING", "PROCESSING", "BRIEF_GENERATE"],
    ["PROCESSING", "EXECUTING", "BRIEF_DELIVER"],
    ["EXECUTING", "VERIFYING", "BRIEF_VERIFY"],
    ["VERIFYING", "COMPLETED", "BRIEF_COMPLETE"],
  ] as const;

  let current = run.state;
  if (current === "COMPLETED") {
    return;
  }

  for (const [expected, next, stepType] of path) {
    if (current !== expected) {
      continue;
    }
    await runs.transition(runId, next, stepType, "worker:daily-brief");
    current = next;
  }

  if (current !== "COMPLETED") {
    throw new Error(
      `Daily brief run ${runId} cannot resume from ${current}`,
    );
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
