import { randomBytes, randomUUID, createHash } from "node:crypto";
import { closeDatabase, db } from "@f4w/db";
import { EventInboxService } from "@f4w/runtime";
import { InboundMailboxConnector } from "@f4w/connectors-imap-smtp";
import { HostingerMailClient } from "@f4w/connectors-hostinger-mail";
import type { ConnectorConfig } from "@f4w/connector-sdk";
import { SchedulerService } from "./scheduler.service";
import { JobRegistry } from "./job-registry";
import { JobExecutor } from "./job-executor";
import { CONTACT_MAILBOX, createMailboxPollExecutor } from "./mailbox-poll";

const eventInbox = new EventInboxService(db);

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

function positiveInteger(name: string, configured: string | undefined, fallback: number): number {
  const value = Number.parseInt(configured ?? String(fallback), 10);
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new Error(`${name} must be a positive integer`);
  }
  return value;
}

// Same Hostinger IMAP config apps/worker/src/main.ts constructs — kept
// duplicated rather than shared, since the two are separately deployed
// services with independent env/config surfaces.
const hostingerImapHost = requiredInProduction("HOSTINGER_IMAP_HOST", "127.0.0.1");
const hostingerImapPort = positiveInteger("HOSTINGER_IMAP_PORT", process.env.HOSTINGER_IMAP_PORT, 993);
const hostingerImapUser = requiredInProduction("HOSTINGER_IMAP_USER", CONTACT_MAILBOX);
const hostingerImapPass = requiredInProduction("HOSTINGER_IMAP_PASSWORD", "dev-password");
const INFO_MAILBOX = "info@focus4ward.ai";
const hostingerInfoImapUser = requiredInProduction("HOSTINGER_INFO_IMAP_USER", INFO_MAILBOX);
const hostingerInfoImapPass = requiredInProduction("HOSTINGER_INFO_IMAP_PASSWORD", "dev-password");
const mailboxPollLookbackMs = positiveInteger(
  "MAILBOX_POLL_LOOKBACK_MS",
  process.env.MAILBOX_POLL_LOOKBACK_MS,
  15 * 60 * 1000,
);

const log = (event: string, detail: Record<string, unknown>) =>
  console.log(JSON.stringify({ timestamp: new Date().toISOString(), service: "f4w-scheduler", event, ...detail }));

const mailboxConnectorConfig: ConnectorConfig = {
  connectorId: "hostinger-inbound-mailbox",
  provider: "imap",
  environment: process.env.NODE_ENV ?? "development",
  config: { mailbox: CONTACT_MAILBOX, readOnly: true },
  credentials: { user: hostingerImapUser, pass: hostingerImapPass },
};
const mailboxConnector = new InboundMailboxConnector(
  new HostingerMailClient({
    host: hostingerImapHost,
    port: hostingerImapPort,
    secure: process.env.HOSTINGER_IMAP_SECURE !== "false",
    user: hostingerImapUser,
    pass: hostingerImapPass,
    mailbox: CONTACT_MAILBOX,
  }),
);

// A-13's mailbox — same Hostinger IMAP host, a separate mailbox login.
const infoMailboxConnectorConfig: ConnectorConfig = {
  connectorId: "hostinger-info-mailbox",
  provider: "imap",
  environment: process.env.NODE_ENV ?? "development",
  config: { mailbox: INFO_MAILBOX, readOnly: true },
  credentials: { user: hostingerInfoImapUser, pass: hostingerInfoImapPass },
};
const infoMailboxConnector = new InboundMailboxConnector(
  new HostingerMailClient({
    host: hostingerImapHost,
    port: hostingerImapPort,
    secure: process.env.HOSTINGER_IMAP_SECURE !== "false",
    user: hostingerInfoImapUser,
    pass: hostingerInfoImapPass,
    mailbox: INFO_MAILBOX,
  }),
);

const pollLeadMailbox = createMailboxPollExecutor({
  eventInbox,
  mailboxConnector,
  mailboxConnectorConfig,
  mailbox: CONTACT_MAILBOX,
  eventType: "mailbox.message.received",
  lookbackMs: mailboxPollLookbackMs,
  log,
});

const pollInfoMailbox = createMailboxPollExecutor({
  eventInbox,
  mailboxConnector: infoMailboxConnector,
  mailboxConnectorConfig: infoMailboxConnectorConfig,
  mailbox: INFO_MAILBOX,
  eventType: "message.received",
  lookbackMs: mailboxPollLookbackMs,
  log,
});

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
  executor.registerExecutor("mailboxPoll", pollLeadMailbox);
  executor.registerExecutor("infoMailboxPoll", pollInfoMailbox);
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
