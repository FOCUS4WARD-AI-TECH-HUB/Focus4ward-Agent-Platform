import type { ApprovalDecision, RunStatus } from "@f4w/contracts";
import {
  WorkflowRunCreatedSchema,
  WorkflowRunDecidedSchema,
} from "@f4w/contracts";
import {
  agentVersions,
  closeDatabase,
  costLedger,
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
import { ActionExecutor, type ConnectorConfig } from "@f4w/connector-sdk";
import { InboundMailboxConnector, SmtpMailConnector } from "@f4w/connectors-imap-smtp";
import { HostingerMailClient } from "@f4w/connectors-hostinger-mail";
import { CONSULTING_CRM, InMemoryWorkbookClient, WorkbookConnector } from "@f4w/workbook-gateway";
import { AgentRegistryService, AgentVersionService } from "@f4w/agent-registry";
import { AIGatewayService } from "@f4w/ai-gateway";
import { eq } from "drizzle-orm";
import { runAgent, type AgentRunnerDeps } from "./agent-runner";
import { buildAgentConfigs } from "./agent-configs";
import {
  AGENT_ID as LEAD_INTAKE_AGENT_ID,
  MAILBOX_LEAD_EVENT_TYPE,
  processLeadIntake,
  type LeadIntakeDeps,
} from "./lead-intake-runner";
import {
  AGENT_ID as INBOX_TRIAGE_AGENT_ID,
  MAILBOX_TRIAGE_EVENT_TYPE,
  processInboxTriage,
  type InboxTriageDeps,
} from "./inbox-triage-runner";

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

const CONTACT_MAILBOX = "contactus@focus4ward.ai";
const hostingerImapHost = requiredInProduction("HOSTINGER_IMAP_HOST", "127.0.0.1");
const hostingerImapPort = positiveInteger(
  "HOSTINGER_IMAP_PORT",
  process.env.HOSTINGER_IMAP_PORT,
  993,
);
const hostingerImapUser = requiredInProduction("HOSTINGER_IMAP_USER", CONTACT_MAILBOX);
const hostingerImapPass = requiredInProduction("HOSTINGER_IMAP_PASSWORD", "dev-password");

// A-13's mailbox — same Hostinger IMAP host, a separate mailbox login.
const INFO_MAILBOX = "info@focus4ward.ai";
const hostingerInfoImapUser = requiredInProduction("HOSTINGER_INFO_IMAP_USER", INFO_MAILBOX);
const hostingerInfoImapPass = requiredInProduction("HOSTINGER_INFO_IMAP_PASSWORD", "dev-password");
// No STAFF_DIRECTORY exists yet (see docs/adrs/0003), so Josephine's inbox is
// a configured address rather than a per-person lookup; falls back to the
// same shared notification address every other agent already uses in dev.
const josephineNotificationEmail =
  process.env.JOSEPHINE_NOTIFICATION_EMAIL ?? notificationRecipient;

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
  credentials: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : {},
};

// Read-only IMAP client for A-01's lead source. Provider is Hostinger per
// the mailbox's own DNS/hosting, but no production IMAP credentials have
// been provisioned yet — dev-safe defaults let the worker start locally;
// production fails closed without real ones (see requiredInProduction).
const mailboxConnectorConfig: ConnectorConfig = {
  connectorId: "hostinger-inbound-mailbox",
  provider: "imap",
  environment: process.env.NODE_ENV ?? "development",
  config: { mailbox: CONTACT_MAILBOX, readOnly: true },
  credentials: { user: hostingerImapUser, pass: hostingerImapPass },
};

// A-13's read-only IMAP source (info@focus4ward.ai).
const infoMailboxConnectorConfig: ConnectorConfig = {
  connectorId: "hostinger-info-mailbox",
  provider: "imap",
  environment: process.env.NODE_ENV ?? "development",
  config: { mailbox: INFO_MAILBOX, readOnly: true },
  credentials: { user: hostingerInfoImapUser, pass: hostingerInfoImapPass },
};

// No CONSULTING_CRM provider (Google Sheets/Excel/Airtable) has been chosen
// yet (see docs/architecture/specification-conformance.md); this dev-safe
// in-memory client keeps A-01 runnable end-to-end and is a drop-in swap once
// one is.
const workbookConnectorConfig: ConnectorConfig = {
  connectorId: "workbook-gateway",
  provider: "workbook",
  environment: process.env.NODE_ENV ?? "development",
  config: { workbook: CONSULTING_CRM },
  credentials: {},
};

const engine = new PgBossWorkflowEngine(databaseUrl);
const dispatcher = new OutboxDispatcher(db, engine);
const runs = new WorkflowRunService(db);
const approvals = new ApprovalRequestService(db);
const policy = new PolicyEngineService();
const mailConnector = new SmtpMailConnector();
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
const workbookConnector = new WorkbookConnector(new InMemoryWorkbookClient());
const actionExecutor = new ActionExecutor();
const agentRegistry = new AgentRegistryService(db);
const agentVersionService = new AgentVersionService(db);

// Every agent's copy is model-generated (see docs/adrs/0004-live-ai-gateway.md
// and docs/adrs/0008-multi-provider-model-routing.md). Any provider with a
// configured key is registered; AI_PROVIDER picks which one agents use by
// default (unset keeps the original anthropic-only behavior). Production
// fails closed if the selected default has no key; locally the worker still
// starts, but each run fails at its model step and records why, rather than
// quietly emitting un-modelled output.
const aiProviders: Record<string, { apiKey: string; defaultModel: string }> = {};
if (process.env.ANTHROPIC_API_KEY) {
  aiProviders.anthropic = {
    apiKey: process.env.ANTHROPIC_API_KEY,
    defaultModel: process.env.AI_MODEL ?? "claude-sonnet-5",
  };
}
if (process.env.GROK_API_KEY) {
  aiProviders.grok = { apiKey: process.env.GROK_API_KEY, defaultModel: process.env.GROK_MODEL ?? "grok-4" };
}
if (process.env.GEMINI_API_KEY) {
  aiProviders.gemini = {
    apiKey: process.env.GEMINI_API_KEY,
    defaultModel: process.env.GEMINI_MODEL ?? "gemini-flash-latest",
  };
}
if (process.env.OPENROUTER_API_KEY) {
  aiProviders.openrouter = {
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultModel: process.env.OPENROUTER_MODEL ?? "openrouter/auto",
  };
}
if (process.env.MISTRAL_API_KEY) {
  aiProviders.mistral = {
    apiKey: process.env.MISTRAL_API_KEY,
    defaultModel: process.env.MISTRAL_MODEL ?? "mistral-small-latest",
  };
}
// DeepSeek is registered like every other provider, but is never the
// implicit choice below — see docs/adrs/0010-deepseek-provider.md. It only
// runs when AI_PROVIDER explicitly names it.
if (process.env.DEEPSEEK_API_KEY) {
  aiProviders.deepseek = {
    apiKey: process.env.DEEPSEEK_API_KEY,
    defaultModel: process.env.DEEPSEEK_MODEL ?? "deepseek-chat",
  };
}
const aiDefaultProvider = (process.env.AI_PROVIDER ?? "anthropic") as
  | "anthropic"
  | "grok"
  | "gemini"
  | "openrouter"
  | "mistral"
  | "deepseek"
  | "openai";
if (!aiProviders[aiDefaultProvider] && process.env.NODE_ENV === "production") {
  throw new Error(
    `AI_PROVIDER is set to "${aiDefaultProvider}" but no matching API key is configured; production requires one`,
  );
}
// The model requested per run must belong to whichever provider is
// actually selected — AI_MODEL previously named an Anthropic model
// unconditionally and got forced onto every provider's request regardless
// of which one was active (found live: a real Gemini call 404'd asking for
// "claude-sonnet-5"). Each provider already carries its own correct
// default (GEMINI_MODEL/GROK_MODEL/DEEPSEEK_MODEL/AI_MODEL-for-anthropic);
// this just asks for that one instead of a foreign one.
const aiModel = aiProviders[aiDefaultProvider]?.defaultModel;
const aiGateway = new AIGatewayService(
  {
    defaultProvider: aiDefaultProvider,
    providers: Object.keys(aiProviders).length > 0 ? aiProviders : undefined,
  },
  {
    onUsage: async (usage) => {
      const rate = perTokenCost(usage.provider, usage.model);
      await db.insert(costLedger).values({
        runId: usage.runId,
        provider: usage.provider,
        unit: `tokens:${usage.model}`,
        quantity: String(usage.totalTokens),
        amount: String(usage.totalTokens * rate),
        currency: "USD",
        fallback: usage.fallback,
      });
    },
  },
);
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
const agentConfigs = buildAgentConfigs({
  workbookConnector,
  workbookConnectorEnvironment: process.env.NODE_ENV ?? "development",
  actionExecutor,
  log,
});

const leadIntakeDeps: LeadIntakeDeps = {
  runs,
  policy,
  approvals,
  actionExecutor,
  mailboxConnector,
  mailboxConnectorConfig,
  mailConnector,
  mailConnectorConfig,
  workbookConnector,
  workbookConnectorConfig,
  agentRegistry,
  agentVersionService,
  approvalWindowMs,
  josephineNotificationEmail,
  log,
};

const inboxTriageDeps: InboxTriageDeps = {
  runs,
  policy,
  approvals,
  actionExecutor,
  mailboxConnector: infoMailboxConnector,
  mailboxConnectorConfig: infoMailboxConnectorConfig,
  mailConnector,
  mailConnectorConfig,
  workbookConnector,
  workbookConnectorEnvironment: process.env.NODE_ENV ?? "development",
  agentRegistry,
  agentVersionService,
  approvalWindowMs,
  log,
};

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
  eventType: string;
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

  // The mailbox-triggered lead flow gets its own state machine (mailbox
  // read -> assess -> CONSULTING_CRM write); "lead.submitted" (the legacy
  // structured-JSON web-form path) still runs through the generic
  // agentConfigs entry below.
  if (run.agentId === LEAD_INTAKE_AGENT_ID && run.eventType === MAILBOX_LEAD_EVENT_TYPE) {
    await processLeadIntake(runId, leadIntakeDeps);
    return;
  }

  // Same reasoning as A-01: A-13's real flow (read info@, classify, route
  // via STAFF_DIRECTORY, draft a reply, approval-gate the send, log to
  // INBOX_SIGNALS) doesn't fit the generic one-mail-to-a-fixed-recipient
  // shape every other agent uses.
  if (run.agentId === INBOX_TRIAGE_AGENT_ID && run.eventType === MAILBOX_TRIAGE_EVENT_TYPE) {
    await processInboxTriage(runId, inboxTriageDeps);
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
    .select({
      state: workflowRuns.state,
      agentId: agentVersions.agentId,
      eventType: eventInbox.eventType,
    })
    .from(workflowRuns)
    .innerJoin(eventInbox, eq(workflowRuns.eventId, eventInbox.eventId))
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

/** Conservative configurable token estimate; override per deployed provider/model. */
function perTokenCost(provider: string, model: string): number {
  const key = `AI_COST_PER_TOKEN_${provider}_${model}`
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "_");
  const configured = Number(
    process.env[key] ?? process.env.AI_COST_PER_TOKEN_USD ?? "0",
  );
  if (!Number.isFinite(configured) || configured < 0) {
    throw new Error(`${key} must be a non-negative number`);
  }
  return configured;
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
