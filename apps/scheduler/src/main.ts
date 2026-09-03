import { randomBytes, randomUUID, createHash } from "node:crypto";
import { closeDatabase, db } from "@f4w/db";
import { EventInboxService } from "@f4w/runtime";
import { SchedulerService } from "./scheduler.service";
import { JobRegistry } from "./job-registry";
import { JobExecutor } from "./job-executor";

const eventInbox = new EventInboxService(db);

/**
 * Submits the canonical event a12-daily-brief is subscribed to (see
 * packages/db/src/seed-dev.ts), so a real workflow run is created and
 * picked up by the worker instead of just logging. Deduped by date, so a
 * retry or an overlapping run within the same day is a no-op rather than
 * a second brief.
 */
async function submitDailyBriefEvent(): Promise<void> {
  const day = new Date().toISOString().slice(0, 10);
  const payload = { trigger: "scheduled", day };
  const payloadSha256 = createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex");
  const now = new Date().toISOString();

  const acceptance = await eventInbox.accept({
    event_id: randomUUID(),
    event_type: "schedule.daily_brief.due",
    occurred_at: now,
    received_at: now,
    source: "scheduler",
    source_account: "scheduler-system",
    source_object_id: `daily-brief-${day}`,
    dedupe_key: `daily-brief-${day}`,
    schema_version: "1.0",
    payload_ref: "internal://scheduler/daily-brief",
    payload_sha256: payloadSha256,
    sensitivity: "CONFIDENTIAL",
    signature_verified: true,
    trace_id: randomBytes(16).toString("hex"),
  });

  console.log(
    `[scheduler] daily brief event ${acceptance.disposition.toLowerCase()}, run_ids=${JSON.stringify(acceptance.run_ids)}`,
  );
}

interface ScheduledEventDefinition {
  eventType: string;
  dedupePrefix: string;
  sensitivity: "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "RESTRICTED";
}

/**
 * Submits the canonical event a schedule-triggered agent (see
 * packages/db/src/seed-dev.ts) is subscribed to, so a real workflow run is
 * created and picked up by the worker — the same pattern
 * submitDailyBriefEvent established. Deduped by day, so an overlapping run
 * within the same day is a no-op.
 */
function makeScheduledEventSubmitter(
  definition: ScheduledEventDefinition,
): () => Promise<void> {
  return async function submitScheduledEvent(): Promise<void> {
    const day = new Date().toISOString().slice(0, 10);
    const payload = { trigger: "scheduled", day };
    const payloadSha256 = createHash("sha256")
      .update(JSON.stringify(payload))
      .digest("hex");
    const now = new Date().toISOString();

    const acceptance = await eventInbox.accept({
      event_id: randomUUID(),
      event_type: definition.eventType,
      occurred_at: now,
      received_at: now,
      source: "scheduler",
      source_account: "scheduler-system",
      source_object_id: `${definition.dedupePrefix}-${day}`,
      dedupe_key: `${definition.dedupePrefix}-${day}`,
      schema_version: "1.0",
      payload_ref: `internal://scheduler/${definition.dedupePrefix}`,
      payload_sha256: payloadSha256,
      sensitivity: definition.sensitivity,
      signature_verified: true,
      trace_id: randomBytes(16).toString("hex"),
    });

    console.log(
      `[scheduler] ${definition.eventType} event ${acceptance.disposition.toLowerCase()}, run_ids=${JSON.stringify(acceptance.run_ids)}`,
    );
  };
}

async function main() {
  console.log("Starting Focus4ward Scheduler Service...");

  const scheduler = new SchedulerService();
  const registry = new JobRegistry();
  const executor = new JobExecutor();

  registry.createBuiltInJobs();
  executor.registerBuiltInExecutors();
  executor.registerExecutor("dailyBriefGeneration", submitDailyBriefEvent);
  executor.registerExecutor(
    "pipelineDigestGeneration",
    makeScheduledEventSubmitter({
      eventType: "schedule.pipeline_digest.due",
      dedupePrefix: "pipeline-digest",
      sensitivity: "CONFIDENTIAL",
    }),
  );
  executor.registerExecutor(
    "weeklyFinancialReportGeneration",
    makeScheduledEventSubmitter({
      eventType: "schedule.weekly_financial_report.due",
      dedupePrefix: "weekly-financial-report",
      sensitivity: "CONFIDENTIAL",
    }),
  );
  executor.registerExecutor(
    "knowledgeDriftReviewGeneration",
    makeScheduledEventSubmitter({
      eventType: "schedule.knowledge_drift_review.due",
      dedupePrefix: "knowledge-drift-review",
      sensitivity: "INTERNAL",
    }),
  );
  executor.registerExecutor(
    "notionSyncGeneration",
    makeScheduledEventSubmitter({
      eventType: "schedule.notion_sync.due",
      dedupePrefix: "notion-sync",
      sensitivity: "INTERNAL",
    }),
  );

  for (const [handler, execFn] of executor.getExecutors().entries()) {
    scheduler.registerExecutor(handler, execFn);
  }

  for (const job of registry.getAllJobs()) {
    scheduler.scheduleJob(job);
  }

  scheduler.start();

  console.log("Scheduler Statistics:");
  console.log(JSON.stringify(scheduler.getStats(), null, 2));
  console.log("Job Registry Statistics:");
  console.log(JSON.stringify(registry.getStats(), null, 2));

  async function shutdown(signal: string): Promise<void> {
    console.log(`Received ${signal}, shutting down gracefully...`);
    scheduler.stop();
    await closeDatabase();
    process.exit(0);
  }

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));

  console.log("Scheduler service running. Press Ctrl+C to stop.");
}

main().catch(async (error) => {
  console.error("Failed to start scheduler service:", error);
  await closeDatabase();
  process.exit(1);
});
