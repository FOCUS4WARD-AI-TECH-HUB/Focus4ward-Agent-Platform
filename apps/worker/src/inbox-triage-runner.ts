import {
  hashProtectedAction,
  type AgentRiskTier,
  type ProtectedAction,
  type RunStatus,
  type Sensitivity,
} from "@f4w/contracts";
import { actionLedger, agentVersions, approvalRequests, db, eventInbox, runOutputs, workflowRuns } from "@f4w/db";
import type { WorkflowRunService } from "@f4w/runtime";
import type { ApprovalRequestService } from "@f4w/approval-service";
import type { PolicyEngineService } from "@f4w/policy-engine";
import type { ActionExecutor, ConnectorConfig, ConnectorResult } from "@f4w/connector-sdk";
import type { InboundMailboxConnector, SmtpMailConnector } from "@f4w/connectors-imap-smtp";
import type { WorkbookConnector } from "@f4w/workbook-gateway";
import { INBOX_SIGNALS, STAFF_DIRECTORY } from "@f4w/workbook-gateway";
import {
  assessIncomingMessage,
  IncomingMessageEmailSchema,
  StaffDirectoryRowSchema,
  type InboxSignalRow,
  type MessageAssessment,
  type StaffDirectoryRow,
} from "@f4w/agent-a13-inbox-triage";
import type { AgentRegistryService, AgentVersionService } from "@f4w/agent-registry";
import { and, eq } from "drizzle-orm";
import { checkAgentRunnable } from "./agent-runner";

export const AGENT_ID = "a13-inbox-triage";
export const MAILBOX_TRIAGE_EVENT_TYPE = "message.received";
const STEP_PREFIX = "TRIAGE";
const ACTOR = `worker:${AGENT_ID}`;
/**
 * Matches policy-definitions.ts's tier-3-approval-required rule's own
 * parameter — used here purely for consistency in the approval queue, not
 * read from the policy decision (see the no-auto-send note below).
 */
const REQUIRED_APPROVER_ROLE = "agent-owner";

export interface InboxTriageDeps {
  runs: WorkflowRunService;
  policy: PolicyEngineService;
  approvals: ApprovalRequestService;
  actionExecutor: ActionExecutor;
  mailboxConnector: InboundMailboxConnector;
  mailboxConnectorConfig: ConnectorConfig;
  mailConnector: SmtpMailConnector;
  mailConnectorConfig: ConnectorConfig;
  workbookConnector: WorkbookConnector;
  workbookConnectorEnvironment: string;
  agentRegistry: AgentRegistryService;
  agentVersionService: AgentVersionService;
  approvalWindowMs: number;
  log: (event: string, detail: Record<string, unknown>) => void;
}

export interface TriageRunContext {
  runId: string;
  state: RunStatus;
  agentVersionId: string;
  riskTier: AgentRiskTier;
  eventType: string;
  sourceAccount: string;
  sourceObjectId: string;
  sensitivity: Sensitivity;
}

async function loadTriageRunContext(runId: string): Promise<TriageRunContext> {
  const [run] = await db
    .select({
      state: workflowRuns.state,
      agentId: agentVersions.agentId,
      agentVersionId: workflowRuns.agentVersionId,
      riskTier: workflowRuns.riskTier,
      eventType: eventInbox.eventType,
      sourceAccount: eventInbox.sourceAccount,
      sourceObjectId: eventInbox.sourceObjectId,
      sensitivity: eventInbox.sensitivity,
    })
    .from(workflowRuns)
    .innerJoin(agentVersions, eq(workflowRuns.agentVersionId, agentVersions.agentVersionId))
    .innerJoin(eventInbox, eq(workflowRuns.eventId, eventInbox.eventId))
    .where(eq(workflowRuns.runId, runId))
    .limit(1);

  if (!run) {
    throw new Error(`Workflow run ${runId} does not exist`);
  }
  if (run.agentId !== AGENT_ID) {
    throw new Error(`No inbox-triage processor is registered for ${run.agentId}`);
  }

  const { agentId: _agentId, ...rest } = run;
  return { ...rest, runId };
}

function workbookConfig(deps: InboxTriageDeps, workbook: typeof STAFF_DIRECTORY | typeof INBOX_SIGNALS): ConnectorConfig {
  return {
    connectorId: "workbook-gateway",
    provider: "workbook",
    environment: deps.workbookConnectorEnvironment,
    config: { workbook },
    credentials: {},
  };
}

/**
 * Mailbox-driven A-13 state machine: RECEIVED -> VALIDATING -> PROCESSING
 * (read info@focus4ward.ai, classify, resolve STAFF_DIRECTORY, draft a
 * reply) -> WAITING_FOR_APPROVAL -> APPROVED -> EXECUTING (send the reply,
 * log to INBOX_SIGNALS) -> VERIFYING -> COMPLETED. There is deliberately no
 * code path from PROCESSING straight to EXECUTING — every run passes
 * through WAITING_FOR_APPROVAL, so "every outbound send requires approval,
 * no exceptions" is a structural property of this file, not something that
 * depends on trusting the policy engine's current rule configuration.
 */
export async function processInboxTriage(runId: string, deps: InboxTriageDeps): Promise<void> {
  const context = await loadTriageRunContext(runId);
  let current = context.state;
  if (current === "COMPLETED") {
    return;
  }

  if (current === "RECEIVED") {
    await deps.runs.transition(runId, "VALIDATING", `${STEP_PREFIX}_ANALYZE`, ACTOR);
    current = "VALIDATING";
  }

  if (current === "VALIDATING") {
    const runnable = await checkAgentRunnable(context.agentVersionId, deps);
    if (!runnable.runnable) {
      await deps.runs.transition(runId, "REJECTED", `${STEP_PREFIX}_AGENT_NOT_RUNNABLE`, "worker:agent-registry");
      deps.log(`workflow.${AGENT_ID}.agent_not_runnable`, { runId, reason: runnable.reason });
      return;
    }

    await deps.runs.transition(runId, "PROCESSING", `${STEP_PREFIX}_CLASSIFY`, ACTOR);
    current = "PROCESSING";
  }

  if (current === "PROCESSING") {
    const assessed = await readAndAssess(runId, context, deps);
    if (!assessed) {
      return;
    }
    const { assessment } = assessed;

    const policyDecision = await deps.policy.evaluatePolicy({
      eventType: context.eventType,
      sensitivity: context.sensitivity,
      source: "mailbox",
      sourceAccount: context.sourceAccount,
      riskTier: context.riskTier,
      context: { actionKind: "external_action" },
    });

    if (!policyDecision.allowed) {
      await deps.runs.transition(runId, "REJECTED", `${STEP_PREFIX}_POLICY_DENIED`, "worker:policy-engine");
      deps.log(`workflow.${AGENT_ID}.denied`, { runId, reason: policyDecision.reason });
      return;
    }

    // Recorded before the approval request so a reviewer can see the actual
    // drafted reply in the console, not just the category/reason string.
    await db.insert(runOutputs).values({
      runId,
      kind: "mail_draft",
      subject: assessment.draftReply.subject,
      body: assessment.draftReply.body,
      model: null,
      totalTokens: null,
    });

    await deps.approvals.createRequest({
      runId,
      action: replyAction(context, assessment),
      contextRevision: policyDecision.ruleId ?? "a13-inbox-triage",
      riskTier: context.riskTier,
      reason: `${assessment.triage.category} message from ${assessment.message.sender} awaiting approval before the drafted reply sends`,
      requiredRole: REQUIRED_APPROVER_ROLE,
      expiresAt: new Date(Date.now() + deps.approvalWindowMs),
    });

    await deps.runs.transition(runId, "WAITING_FOR_APPROVAL", `${STEP_PREFIX}_ROUTE`, "worker:policy-engine");
    deps.log(`workflow.${AGENT_ID}.awaiting_approval`, {
      runId,
      category: assessment.triage.category,
      handlerName: assessment.handlerName ?? null,
    });
    return;
  } else if (current === "APPROVED") {
    await deps.runs.transition(runId, "EXECUTING", `${STEP_PREFIX}_REPLY`, ACTOR);
    current = "EXECUTING";
  }

  if (current === "EXECUTING") {
    const delivered = await sendReplyAndLogSignal(runId, context, deps);
    if (!delivered) {
      return;
    }
    await deps.runs.transition(runId, "VERIFYING", `${STEP_PREFIX}_VERIFY`, ACTOR);
    current = "VERIFYING";
  }

  if (current === "VERIFYING") {
    await deps.runs.transition(runId, "COMPLETED", `${STEP_PREFIX}_COMPLETE`, ACTOR);
    current = "COMPLETED";
  }

  if (current !== "COMPLETED") {
    throw new Error(`${AGENT_ID} run ${runId} cannot resume from ${current}`);
  }

  deps.log(`workflow.${AGENT_ID}.completed`, { runId });
}

/**
 * Reads the source message and STAFF_DIRECTORY and runs the deterministic
 * classify/route/draft pipeline. Stateless across calls, like A-01's
 * equivalent — the EXECUTING step re-derives the same assessment rather
 * than persisting it, so it never drifts from what the approver actually
 * saw.
 */
async function readAndAssess(
  runId: string,
  context: TriageRunContext,
  deps: InboxTriageDeps,
): Promise<{ assessment: MessageAssessment } | undefined> {
  const readActionId = await recordAction({
    runId,
    action: mailboxReadAction(context),
    riskTier: context.riskTier,
    idempotencyKey: `${runId}:read-message`,
  });

  const readResult = await deps.actionExecutor.executeWithGuarantees(
    deps.mailboxConnector,
    {
      connector: "inbound-mailbox",
      operation: "read_incoming_email",
      target: context.sourceAccount,
      parameters: { messageId: context.sourceObjectId },
      idempotencyKey: `${runId}:read-message`,
    },
    deps.mailboxConnectorConfig,
  );
  await completeAction(readActionId, readResult);

  if (!readResult.success) {
    await deps.runs.transition(runId, "FAILED", `${STEP_PREFIX}_MAILBOX_READ_FAILED`, "worker:inbound-mailbox");
    deps.log(`workflow.${AGENT_ID}.mailbox_read_failed`, { runId, error: readResult.error });
    return undefined;
  }

  const email = IncomingMessageEmailSchema.parse({
    messageId: context.sourceObjectId,
    mailbox: readResult.data?.mailbox,
    from: readResult.data?.from,
    subject: readResult.data?.subject,
    text: readResult.data?.text,
    receivedAt: readResult.data?.receivedAt,
  });

  const staffDirectory = await readStaffDirectory(runId, context, deps);
  const assessment = await assessIncomingMessage(email, staffDirectory);
  return { assessment };
}

async function readStaffDirectory(
  runId: string,
  context: TriageRunContext,
  deps: InboxTriageDeps,
): Promise<StaffDirectoryRow[]> {
  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.workbookConnector,
    {
      connector: "workbook-gateway",
      operation: "read_rows",
      target: STAFF_DIRECTORY,
      parameters: {},
      idempotencyKey: `${runId}:read-staff-directory`,
    },
    workbookConfig(deps, STAFF_DIRECTORY),
  );

  if (!result.success) {
    deps.log(`workflow.${AGENT_ID}.staff_directory_read_failed`, { runId, error: result.error });
    return [];
  }

  const rows = Array.isArray(result.data?.rows) ? (result.data.rows as Record<string, unknown>[]) : [];
  const parsed: StaffDirectoryRow[] = [];
  for (const row of rows) {
    const validated = StaffDirectoryRowSchema.safeParse(row);
    if (validated.success) {
      parsed.push(validated.data);
    }
  }
  return parsed;
}

async function sendReplyAndLogSignal(
  runId: string,
  context: TriageRunContext,
  deps: InboxTriageDeps,
): Promise<boolean> {
  const assessed = await readAndAssess(runId, context, deps);
  if (!assessed) {
    return false;
  }
  const { assessment } = assessed;

  const action = replyAction(context, assessment);
  const sendActionId = await recordAction({
    runId,
    approvalId: await approvalIdForAction(runId, action),
    action,
    riskTier: context.riskTier,
    idempotencyKey: runId,
  });

  const sendResult = await deps.actionExecutor.executeWithGuarantees(
    deps.mailConnector,
    {
      connector: "mail",
      operation: "acknowledge_message",
      target: assessment.message.sender,
      parameters: {
        to: assessment.message.sender,
        subject: assessment.draftReply.subject,
        html: assessment.draftReply.body,
      },
      idempotencyKey: runId,
    },
    deps.mailConnectorConfig,
  );
  await completeAction(sendActionId, sendResult);

  if (!sendResult.success) {
    await deps.runs.transition(runId, "FAILED", `${STEP_PREFIX}_REPLY_FAILED`, "worker:mail");
    deps.log(`workflow.${AGENT_ID}.reply_failed`, { runId, error: sendResult.error });
    return false;
  }

  await writeInboxSignal(runId, assessment, deps);
  deps.log(`workflow.${AGENT_ID}.replied`, { runId, category: assessment.triage.category });
  return true;
}

async function writeInboxSignal(runId: string, assessment: MessageAssessment, deps: InboxTriageDeps): Promise<void> {
  const row: InboxSignalRow = {
    sourceMessageId: assessment.sourceMessageId,
    sender: assessment.message.sender,
    subject: assessment.message.subject,
    category: assessment.triage.category,
    urgency: assessment.triage.metadata?.analysis
      ? ((assessment.triage.metadata.analysis as { urgency?: "high" | "medium" | "low" }).urgency ?? "low")
      : "low",
    handlerKey: assessment.triage.suggestedHandler,
    handlerName: assessment.handlerName ?? null,
    requiresHumanReview: assessment.triage.requiresHumanReview,
    repliedAt: new Date().toISOString(),
  };

  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.workbookConnector,
    {
      connector: "workbook-gateway",
      operation: "append_row",
      target: INBOX_SIGNALS,
      parameters: { worksheet: "Signals", values: row },
      idempotencyKey: `${runId}:log-signal`,
    },
    workbookConfig(deps, INBOX_SIGNALS),
  );

  deps.log(`workflow.${AGENT_ID}.signal_logged`, { runId, success: result.success, error: result.error });
}

async function approvalIdForAction(runId: string, action: ProtectedAction): Promise<string | undefined> {
  const [request] = await db
    .select({ approvalId: approvalRequests.approvalId })
    .from(approvalRequests)
    .where(and(eq(approvalRequests.runId, runId), eq(approvalRequests.actionHash, hashProtectedAction(action))))
    .limit(1);
  return request?.approvalId ?? undefined;
}

export function mailboxReadAction(context: TriageRunContext): ProtectedAction {
  return {
    connector: "inbound-mailbox",
    operation: "read_incoming_email",
    target: context.sourceAccount,
    arguments: { messageId: context.sourceObjectId },
    source_revision: context.eventType,
    policy_version: "a13-inbox-triage",
  };
}

export function replyAction(context: TriageRunContext, assessment: MessageAssessment): ProtectedAction {
  return {
    connector: "mail",
    operation: "acknowledge_message",
    target: assessment.message.sender,
    arguments: { category: assessment.triage.category, sourceMessageId: assessment.sourceMessageId },
    source_revision: context.eventType,
    policy_version: "a13-inbox-triage",
  };
}

async function recordAction(params: {
  runId: string;
  approvalId?: string;
  action: ProtectedAction;
  riskTier: AgentRiskTier;
  idempotencyKey: string;
}): Promise<string> {
  const actionHash = hashProtectedAction(params.action);
  const [inserted] = await db
    .insert(actionLedger)
    .values({
      runId: params.runId,
      approvalId: params.approvalId,
      connector: params.action.connector,
      operation: params.action.operation,
      target: params.action.target,
      idempotencyKey: params.idempotencyKey,
      actionHash,
      riskTier: params.riskTier,
      state: "PENDING",
    })
    .onConflictDoNothing()
    .returning({ actionId: actionLedger.actionId });

  const actionId =
    inserted?.actionId ??
    (
      await db
        .select({ actionId: actionLedger.actionId })
        .from(actionLedger)
        .where(
          and(
            eq(actionLedger.connector, params.action.connector),
            eq(actionLedger.operation, params.action.operation),
            eq(actionLedger.idempotencyKey, params.idempotencyKey),
          ),
        )
        .limit(1)
    )[0]?.actionId;

  if (!actionId) {
    throw new Error(`Could not create action ledger entry for ${params.idempotencyKey}`);
  }
  return actionId;
}

async function completeAction(actionId: string, result: ConnectorResult): Promise<void> {
  if (result.success) {
    const providerId =
      typeof result.data?.rowId === "string"
        ? result.data.rowId
        : typeof result.data?.messageId === "string"
          ? result.data.messageId
          : null;
    await db
      .update(actionLedger)
      .set({ state: "SUCCEEDED", providerId, resultRef: "connector:verified", verifiedAt: new Date() })
      .where(eq(actionLedger.actionId, actionId));
    return;
  }

  await db
    .update(actionLedger)
    .set({ state: "FAILED", resultRef: result.error ?? "connector action failed" })
    .where(eq(actionLedger.actionId, actionId));
}
