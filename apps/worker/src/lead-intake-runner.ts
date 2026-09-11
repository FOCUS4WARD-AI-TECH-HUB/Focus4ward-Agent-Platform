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
import { CONSULTING_CRM } from "@f4w/workbook-gateway";
import {
  assessIncomingLead,
  IncomingLeadEmailSchema,
  type LeadAssessment,
} from "@f4w/agent-a01-lead-intake";
import type { AgentRegistryService, AgentVersionService } from "@f4w/agent-registry";
import { and, eq } from "drizzle-orm";
import { checkAgentRunnable } from "./agent-runner";

export const AGENT_ID = "a01-lead-intake";
/** The only trigger this handler serves; agent-configs.ts still owns "lead.submitted" (the legacy structured-JSON web-form path). */
export const MAILBOX_LEAD_EVENT_TYPE = "mailbox.message.received";
const STEP_PREFIX = "LEAD";
const ACTOR = `worker:${AGENT_ID}`;

export interface LeadIntakeDeps {
  runs: WorkflowRunService;
  policy: PolicyEngineService;
  approvals: ApprovalRequestService;
  actionExecutor: ActionExecutor;
  mailboxConnector: InboundMailboxConnector;
  mailboxConnectorConfig: ConnectorConfig;
  mailConnector: SmtpMailConnector;
  mailConnectorConfig: ConnectorConfig;
  workbookConnector: WorkbookConnector;
  workbookConnectorConfig: ConnectorConfig;
  agentRegistry: AgentRegistryService;
  agentVersionService: AgentVersionService;
  approvalWindowMs: number;
  /** Informational recipient for "a lead is waiting for review" (Josephine); never the approver. */
  josephineNotificationEmail: string;
  log: (event: string, detail: Record<string, unknown>) => void;
}

export interface LeadRunContext {
  runId: string;
  state: RunStatus;
  agentVersionId: string;
  riskTier: AgentRiskTier;
  eventType: string;
  sourceAccount: string;
  sourceObjectId: string;
  sensitivity: Sensitivity;
}

async function loadLeadRunContext(runId: string): Promise<LeadRunContext> {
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
    throw new Error(`No lead-intake processor is registered for ${run.agentId}`);
  }

  const { agentId: _agentId, ...rest } = run;
  return { ...rest, runId };
}

/**
 * Mailbox-driven A-01 state machine: RECEIVED -> VALIDATING -> PROCESSING
 * (read contactus@focus4ward.ai, extract, validate, classify, score) ->
 * WAITING_FOR_APPROVAL (John Smith, or Rose for ENTERPRISE) -> APPROVED ->
 * EXECUTING (append to CONSULTING_CRM) -> VERIFYING -> COMPLETED. A-01 never
 * emails the lead back — the only outbound send anywhere in this path is the
 * internal Josephine notification, and the approval decision itself only
 * ever happens through the platform's approval endpoints, never by reply to
 * that notification.
 */
export async function processLeadIntake(runId: string, deps: LeadIntakeDeps): Promise<void> {
  const context = await loadLeadRunContext(runId);
  let current = context.state;
  if (current === "COMPLETED") {
    return;
  }

  if (current === "RECEIVED") {
    await deps.runs.transition(runId, "VALIDATING", `${STEP_PREFIX}_VALIDATE`, ACTOR);
    current = "VALIDATING";
  }

  if (current === "VALIDATING") {
    const runnable = await checkAgentRunnable(context.agentVersionId, deps);
    if (!runnable.runnable) {
      await deps.runs.transition(runId, "REJECTED", `${STEP_PREFIX}_AGENT_NOT_RUNNABLE`, "worker:agent-registry");
      deps.log(`workflow.${AGENT_ID}.agent_not_runnable`, { runId, reason: runnable.reason });
      return;
    }

    await deps.runs.transition(runId, "PROCESSING", `${STEP_PREFIX}_ASSESS`, ACTOR);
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
      context: {},
    });

    if (!policyDecision.allowed) {
      await deps.runs.transition(runId, "REJECTED", `${STEP_PREFIX}_POLICY_DENIED`, "worker:policy-engine");
      deps.log(`workflow.${AGENT_ID}.denied`, { runId, reason: policyDecision.reason });
      return;
    }

    // Every assessment is held for in-platform review during the pilot
    // (assessIncomingLead.requiresApproval is always true); which role
    // reviews it depends on the lead's classification, not the generic
    // policy engine's risk-tier rules.
    const { requiredRole, reason } = approvalRoutingFor(assessment);

    // Recorded before the approval request, not after the CRM write, so a
    // reviewer looking at the run in the console can see the actual
    // assessment they're being asked to approve, not just the reason string.
    await db.insert(runOutputs).values({
      runId,
      kind: "workbook_row",
      subject: `CONSULTING_CRM: ${assessment.lead.company} (${assessment.classification})`,
      body: JSON.stringify(serializeAssessment(assessment), null, 2),
      model: null,
      totalTokens: null,
    });

    await deps.approvals.createRequest({
      runId,
      action: crmWriteAction(context, assessment),
      contextRevision: policyDecision.ruleId ?? "a01-lead-intake",
      riskTier: context.riskTier,
      reason,
      requiredRole,
      expiresAt: new Date(Date.now() + deps.approvalWindowMs),
    });

    await notifyJosephine(runId, context, assessment, deps);

    await deps.runs.transition(runId, "WAITING_FOR_APPROVAL", `${STEP_PREFIX}_ROUTE`, "worker:policy-engine");
    deps.log(`workflow.${AGENT_ID}.awaiting_approval`, {
      runId,
      classification: assessment.classification,
      score: assessment.score,
      requiredRole,
    });
    return;
  } else if (current === "APPROVED") {
    await deps.runs.transition(runId, "EXECUTING", `${STEP_PREFIX}_WRITE_CRM`, ACTOR);
    current = "EXECUTING";
  }

  if (current === "EXECUTING") {
    const delivered = await writeToConsultingCrm(runId, context, deps);
    if (!delivered) {
      return;
    }
    await deps.runs.transition(runId, "VERIFYING", `${STEP_PREFIX}_VERIFY`, ACTOR);
    current = "VERIFYING";
  }

  if (current === "VERIFYING") {
    await deps.runs.transition(runId, "COMPLETED", `${STEP_PREFIX}_CONFIRM`, ACTOR);
    current = "COMPLETED";
  }

  if (current !== "COMPLETED") {
    throw new Error(`${AGENT_ID} run ${runId} cannot resume from ${current}`);
  }

  deps.log(`workflow.${AGENT_ID}.completed`, { runId });
}

/**
 * Reads the source email through the read-only mailbox connector and runs
 * the deterministic extract/validate/classify/score pipeline. Deliberately
 * stateless across calls (nothing about the assessment is persisted) so the
 * EXECUTING step can re-derive the exact same assessment after a human
 * approval, however long that takes, without a second data path to keep in
 * sync.
 */
async function readAndAssess(
  runId: string,
  context: LeadRunContext,
  deps: LeadIntakeDeps,
): Promise<{ assessment: LeadAssessment } | undefined> {
  const actionId = await recordAction({
    runId,
    action: mailboxReadAction(context),
    riskTier: context.riskTier,
    idempotencyKey: `${runId}:read-mailbox`,
  });

  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.mailboxConnector,
    {
      connector: "inbound-mailbox",
      operation: "read_incoming_email",
      target: context.sourceAccount,
      parameters: { messageId: context.sourceObjectId },
      idempotencyKey: `${runId}:read-mailbox`,
    },
    deps.mailboxConnectorConfig,
  );
  await completeAction(actionId, result);

  if (!result.success) {
    await deps.runs.transition(runId, "FAILED", `${STEP_PREFIX}_MAILBOX_READ_FAILED`, "worker:inbound-mailbox");
    deps.log(`workflow.${AGENT_ID}.mailbox_read_failed`, { runId, error: result.error });
    return undefined;
  }

  const email = IncomingLeadEmailSchema.parse({
    messageId: context.sourceObjectId,
    mailbox: result.data?.mailbox,
    from: result.data?.from,
    subject: result.data?.subject,
    text: result.data?.text,
    receivedAt: result.data?.receivedAt,
  });

  return { assessment: assessIncomingLead(email) };
}

async function writeToConsultingCrm(
  runId: string,
  context: LeadRunContext,
  deps: LeadIntakeDeps,
): Promise<boolean> {
  const assessed = await readAndAssess(runId, context, deps);
  if (!assessed) {
    return false;
  }
  const { assessment } = assessed;
  const action = crmWriteAction(context, assessment);
  const actionId = await recordAction({
    runId,
    approvalId: await approvalIdForAction(runId, action),
    action,
    riskTier: context.riskTier,
    idempotencyKey: runId,
  });

  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.workbookConnector,
    {
      connector: "workbook-gateway",
      operation: "append_lead_assessment",
      target: CONSULTING_CRM,
      parameters: { assessment: serializeAssessment(assessment) },
      idempotencyKey: runId,
    },
    deps.workbookConnectorConfig,
  );
  await completeAction(actionId, result);

  if (!result.success) {
    await deps.runs.transition(runId, "FAILED", `${STEP_PREFIX}_CRM_WRITE_FAILED`, "worker:workbook-gateway");
    deps.log(`workflow.${AGENT_ID}.crm_write_failed`, { runId, error: result.error });
    return false;
  }

  deps.log(`workflow.${AGENT_ID}.crm_written`, { runId, rowId: result.data?.rowId });
  return true;
}

async function notifyJosephine(
  runId: string,
  context: LeadRunContext,
  assessment: LeadAssessment,
  deps: LeadIntakeDeps,
): Promise<void> {
  const subject = `Lead ready for review: ${assessment.lead.company} (${assessment.classification})`;
  const html = [
    `<h1>New lead assessed</h1>`,
    `<p>Company: ${escapeHtml(assessment.lead.company)}</p>`,
    `<p>Contact: ${escapeHtml(assessment.lead.firstName)} ${escapeHtml(assessment.lead.lastName)} &lt;${escapeHtml(assessment.lead.email)}&gt;</p>`,
    `<p>Classification: ${assessment.classification} (score ${assessment.score})</p>`,
    `<p>Reviewer: ${assessment.escalationOwner ?? "John Smith"}</p>`,
    `<p>This is informational only — the approval itself happens in the Agent Platform, not by replying to this email.</p>`,
  ].join("");

  await db.insert(runOutputs).values({
    runId,
    kind: "notification",
    subject,
    body: html,
    model: null,
    totalTokens: null,
  });

  const action: ProtectedAction = {
    connector: "mail",
    operation: "notify_assignment",
    target: deps.josephineNotificationEmail,
    arguments: { eventType: context.eventType, classification: assessment.classification },
    source_revision: context.eventType,
    policy_version: "a01-lead-intake",
  };
  const actionId = await recordAction({
    runId,
    action,
    riskTier: context.riskTier,
    idempotencyKey: `${runId}:notify-josephine`,
  });

  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.mailConnector,
    {
      connector: "mail",
      operation: "notify_assignment",
      target: deps.josephineNotificationEmail,
      parameters: { to: deps.josephineNotificationEmail, subject, html },
      idempotencyKey: `${runId}:notify-josephine`,
    },
    deps.mailConnectorConfig,
  );
  await completeAction(actionId, result);

  deps.log(`workflow.${AGENT_ID}.josephine_notified`, { runId, success: result.success });
}

async function approvalIdForAction(
  runId: string,
  action: ProtectedAction,
): Promise<string | undefined> {
  const [request] = await db
    .select({ approvalId: approvalRequests.approvalId })
    .from(approvalRequests)
    .where(
      and(eq(approvalRequests.runId, runId), eq(approvalRequests.actionHash, hashProtectedAction(action))),
    )
    .limit(1);
  return request?.approvalId ?? undefined;
}

/**
 * ENTERPRISE leads route to Rose ("administrator", the platform's
 * highest-privilege role) instead of John Smith ("approver") — "Rose
 * approves anything enterprise-level." Both still go through the same
 * in-platform approval queue; nothing here bypasses it.
 */
export function approvalRoutingFor(
  assessment: Pick<LeadAssessment, "classification" | "score">,
): { requiredRole: "administrator" | "approver"; reason: string } {
  if (assessment.classification === "ENTERPRISE") {
    return {
      requiredRole: "administrator",
      reason: `Enterprise lead (score ${assessment.score}) escalated to Rose for review before CONSULTING_CRM is updated`,
    };
  }
  return {
    requiredRole: "approver",
    reason: `Lead assessment (${assessment.classification}, score ${assessment.score}) awaiting John Smith's review before CONSULTING_CRM is updated`,
  };
}

export function mailboxReadAction(context: LeadRunContext): ProtectedAction {
  return {
    connector: "inbound-mailbox",
    operation: "read_incoming_email",
    target: context.sourceAccount,
    arguments: { messageId: context.sourceObjectId },
    source_revision: context.eventType,
    policy_version: "a01-lead-intake",
  };
}

export function crmWriteAction(context: LeadRunContext, assessment: LeadAssessment): ProtectedAction {
  return {
    connector: "workbook-gateway",
    operation: "append_lead_assessment",
    target: CONSULTING_CRM,
    arguments: {
      classification: assessment.classification,
      score: assessment.score,
      sourceMessageId: assessment.sourceMessageId,
    },
    source_revision: context.eventType,
    policy_version: "a01-lead-intake",
  };
}

export function serializeAssessment(assessment: LeadAssessment): Record<string, unknown> {
  return {
    company: assessment.lead.company,
    firstName: assessment.lead.firstName,
    lastName: assessment.lead.lastName,
    email: assessment.lead.email,
    phone: assessment.lead.phone ?? null,
    companySize: assessment.lead.companySize ?? null,
    industry: assessment.lead.industry ?? null,
    region: assessment.lead.region ?? null,
    notes: assessment.lead.notes ?? null,
    classification: assessment.classification,
    score: assessment.score,
    approvalOwner: assessment.approvalOwner,
    escalationOwner: assessment.escalationOwner ?? null,
    sourceMessageId: assessment.sourceMessageId,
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
