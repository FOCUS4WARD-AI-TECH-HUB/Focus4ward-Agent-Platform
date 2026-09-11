import {
  hashProtectedAction,
  type AgentRiskTier,
  type ProtectedAction,
  type RunStatus,
  type Sensitivity,
} from "@f4w/contracts";
import {
  actionLedger,
  agentVersions,
  approvalRequests,
  db,
  eventInbox,
  runOutputs,
  workflowRuns,
} from "@f4w/db";
import type { WorkflowRunService } from "@f4w/runtime";
import type { ApprovalRequestService } from "@f4w/approval-service";
import type { PolicyEngineService } from "@f4w/policy-engine";
import type { ActionExecutor, ConnectorConfig } from "@f4w/connector-sdk";
import type { SmtpMailConnector } from "@f4w/connectors-imap-smtp";
import type {
  AgentRegistryService,
  AgentVersionService,
} from "@f4w/agent-registry";
import type { AIGatewayService } from "@f4w/ai-gateway";
import { and, eq } from "drizzle-orm";

export interface AgentRunContext {
  runId: string;
  agentId: string;
  riskTier: AgentRiskTier;
  eventType: string;
  source: string;
  sourceAccount: string;
  sensitivity: Sensitivity;
}

export interface AgentGenerated {
  subject: string;
  body: string;
}

/**
 * Maps to the policy-engine's existing built-in rules (see
 * packages/policy-engine/src/policy-definitions.ts) with no engine changes:
 * "internal_draft" never puts an actionKind in policy context, so no Tier 1
 * rule matches and the run auto-allows; "sensitivity_gated" relies on the
 * event's own sensitivity field (Tier 2 rules key off it directly);
 * "external_action" always requires approval (Tier 3); "escalate_always"
 * always escalates (Tier 4).
 */
export type AgentActionKind =
  | "internal_draft"
  | "sensitivity_gated"
  | "external_action"
  | "escalate_always";

export interface AgentRunnerConfig {
  agentId: string;
  actionKind: AgentActionKind;
  operation: string;
  stepPrefix: string;
  /** Whether EXECUTING sends real mail through the SMTP connector, or just persists a synthetic draft with no external call. */
  mailShaped: boolean;
  /**
   * The agent's standing instruction, sent as the model's system prompt.
   * Should state the agent's role and its autonomy boundary from
   * docs/Focus4ward_Agent_Ecosystem_Tech_Implementation_Pack_v2_0.docx s7.
   */
  systemPrompt: string;
  generate: (context: AgentRunContext) => Promise<AgentGenerated>;
}

export interface AgentRunnerDeps {
  runs: WorkflowRunService;
  policy: PolicyEngineService;
  approvals: ApprovalRequestService;
  actionExecutor: ActionExecutor;
  mailConnector: SmtpMailConnector;
  mailConnectorConfig: ConnectorConfig;
  agentRegistry: AgentRegistryService;
  agentVersionService: AgentVersionService;
  aiGateway: AIGatewayService;
  aiModel: string | undefined;
  approvalWindowMs: number;
  notificationRecipient: string;
  log: (event: string, detail: Record<string, unknown>) => void;
}

interface LoadedAgentRunContext extends AgentRunContext {
  state: RunStatus;
  agentVersionId: string;
}

export async function loadAgentRunContext(
  runId: string,
): Promise<LoadedAgentRunContext> {
  const [run] = await db
    .select({
      state: workflowRuns.state,
      agentId: agentVersions.agentId,
      agentVersionId: workflowRuns.agentVersionId,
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

  return { ...run, runId };
}

/**
 * Generic governed-agent state machine: RECEIVED -> VALIDATING -> PROCESSING
 * -> policy check -> [WAITING_FOR_APPROVAL -> APPROVED] -> EXECUTING ->
 * VERIFYING -> COMPLETED. Every agent registered in apps/worker/src/agent-configs.ts
 * runs through this same path; only `generate`, `actionKind`, and
 * `mailShaped` differ per agent. A run that requires approval stops at
 * WAITING_FOR_APPROVAL and resumes later via main.ts's
 * "workflow.run.decided" handler once a human decides.
 */
export async function runAgent(
  runId: string,
  config: AgentRunnerConfig,
  deps: AgentRunnerDeps,
): Promise<void> {
  const context = await loadAgentRunContext(runId);
  if (context.agentId !== config.agentId) {
    throw new Error(`No worker processor is registered for ${context.agentId}`);
  }

  let current = context.state;
  if (current === "COMPLETED") {
    return;
  }

  const prefix = config.stepPrefix;
  const actor = `worker:${config.agentId}`;

  if (current === "RECEIVED") {
    await deps.runs.transition(
      runId,
      "VALIDATING",
      `${prefix}_VALIDATE`,
      actor,
    );
    current = "VALIDATING";
  }

  if (current === "VALIDATING") {
    const runnable = await checkAgentRunnable(context.agentVersionId, deps);
    if (!runnable.runnable) {
      await deps.runs.transition(
        runId,
        "REJECTED",
        `${prefix}_AGENT_NOT_RUNNABLE`,
        "worker:agent-registry",
      );
      deps.log(`workflow.${config.agentId}.agent_not_runnable`, {
        runId,
        reason: runnable.reason,
      });
      return;
    }

    await deps.runs.transition(
      runId,
      "PROCESSING",
      `${prefix}_GENERATE`,
      actor,
    );
    current = "PROCESSING";
  }

  if (current === "PROCESSING") {
    const policyContext: Record<string, unknown> = {};
    if (config.actionKind === "external_action") {
      policyContext.actionKind = "external_action";
    } else if (config.actionKind === "escalate_always") {
      policyContext.actionKind = "any_action";
    }

    const decision = await deps.policy.evaluatePolicy({
      eventType: context.eventType,
      sensitivity: context.sensitivity,
      source: context.source,
      sourceAccount: context.sourceAccount,
      riskTier: context.riskTier,
      context: policyContext,
    });

    if (!decision.allowed) {
      await deps.runs.transition(
        runId,
        "REJECTED",
        `${prefix}_POLICY_DENIED`,
        "worker:policy-engine",
      );
      deps.log(`workflow.${config.agentId}.denied`, {
        runId,
        reason: decision.reason,
      });
      return;
    }

    if (decision.escalationRequired) {
      await deps.runs.transition(
        runId,
        "ESCALATED",
        `${prefix}_ESCALATED`,
        "worker:policy-engine",
      );
      deps.log(`workflow.${config.agentId}.escalated`, {
        runId,
        reason: decision.reason,
      });
      return;
    }

    if (decision.requiresApproval) {
      const requiredRole = decision.additionalContext?.requiredRole;
      await deps.approvals.createRequest({
        runId,
        action: protectedAction(
          context,
          config,
          deps,
          decision.ruleId ?? "policy-engine",
        ),
        contextRevision: decision.ruleId ?? "policy-engine",
        riskTier: context.riskTier,
        reason: decision.reason,
        requiredRole:
          typeof requiredRole === "string" ? requiredRole : undefined,
        expiresAt: new Date(Date.now() + deps.approvalWindowMs),
      });
      await deps.runs.transition(
        runId,
        "WAITING_FOR_APPROVAL",
        `${prefix}_AWAIT_APPROVAL`,
        "worker:policy-engine",
      );
      deps.log(`workflow.${config.agentId}.awaiting_approval`, {
        runId,
        reason: decision.reason,
      });
      return;
    }

    await deps.runs.transition(runId, "EXECUTING", `${prefix}_DELIVER`, actor);
    current = "EXECUTING";
  } else if (current === "APPROVED") {
    await deps.runs.transition(runId, "EXECUTING", `${prefix}_DELIVER`, actor);
    current = "EXECUTING";
  }

  if (current === "EXECUTING") {
    const delivered = await executeAgentAction(runId, context, config, deps);
    if (!delivered) {
      return;
    }
    await deps.runs.transition(runId, "VERIFYING", `${prefix}_VERIFY`, actor);
    current = "VERIFYING";
  }

  if (current === "VERIFYING") {
    await deps.runs.transition(runId, "COMPLETED", `${prefix}_COMPLETE`, actor);
    current = "COMPLETED";
  }

  if (current !== "COMPLETED") {
    throw new Error(
      `${config.agentId} run ${runId} cannot resume from ${current}`,
    );
  }

  deps.log(`workflow.${config.agentId}.completed`, { runId });
}

/**
 * Governance gate at the VALIDATING step: a run only proceeds while its
 * agent version is still ACTIVE and the agent definition is still active.
 * Without this, retiring a version or deactivating an agent stopped new
 * runs from being created but let already-queued runs execute anyway.
 * This is the architecture diagram's "versioned agent registry" stage —
 * @f4w/agent-registry owns the lookup rather than the worker re-querying
 * agent tables itself.
 */
export async function checkAgentRunnable(
  agentVersionId: string,
  deps: Pick<AgentRunnerDeps, "agentRegistry" | "agentVersionService">,
): Promise<{ runnable: boolean; reason?: string }> {
  const version = await deps.agentVersionService.getVersion(agentVersionId);
  if (!version) {
    return {
      runnable: false,
      reason: `agent version ${agentVersionId} does not exist`,
    };
  }

  if (version.status !== "ACTIVE") {
    return {
      runnable: false,
      reason: `agent version ${version.version} is ${version.status}, not ACTIVE`,
    };
  }

  const agent = await deps.agentRegistry.getAgent(version.agentId);
  if (!agent) {
    return {
      runnable: false,
      reason: `agent ${version.agentId} is not registered`,
    };
  }

  if (!agent.active) {
    return {
      runnable: false,
      reason: `agent ${version.agentId} is deactivated`,
    };
  }

  return { runnable: true };
}

/**
 * Runs the agent's mock generator and, for mail-shaped agents, sends the
 * result through the SMTP connector (a local dev mail catcher unless
 * SMTP_HOST is configured — see deploy/compose/docker-compose.dev.yml).
 * Non-mail-shaped agents persist the generated draft only in run history;
 * no connector exists for their real target system (CRM, Notion, etc. —
 * see docs/adrs/0003-all-agents-synthetic-spine.md). Transitions the run to
 * FAILED and returns false on delivery failure instead of throwing, since a
 * send failure is an expected, recordable outcome.
 */
/**
 * The architecture diagram's "minimum-necessary context" stage: the model
 * sees the run's routing and classification facts only — never the raw event
 * payload, and never anything the agent did not need to do its job.
 */
function minimumNecessaryContext(
  context: AgentRunContext,
): Record<string, string> {
  return {
    agentId: context.agentId,
    eventType: context.eventType,
    source: context.source,
    sensitivity: context.sensitivity,
    riskTier: context.riskTier,
  };
}

/**
 * Turns the agent's synthetic source data into final copy via the AI
 * gateway. The generator beneath remains the (mock) data layer; this is the
 * language layer. Throws when no provider is configured — the run then fails
 * and records why, rather than silently falling back to un-modelled output.
 */
async function draftWithModel(
  context: AgentRunContext,
  config: AgentRunnerConfig,
  deps: AgentRunnerDeps,
  sourceDraft: AgentGenerated,
): Promise<{ body: string; model: string; totalTokens: number }> {
  const completion = await deps.aiGateway.chatCompletion(
    {
      model: deps.aiModel,
      stream: false,
      maxTokens: 2048,
      messages: [
        { role: "system", content: config.systemPrompt },
        {
          role: "user",
          content: [
            `Run context: ${JSON.stringify(minimumNecessaryContext(context))}`,
            "",
            `Subject: ${sourceDraft.subject}`,
            "",
            "Source data assembled for this run:",
            sourceDraft.body,
            "",
            "Write the final body for this deliverable as simple HTML.",
            "Use only facts present in the source data above; do not invent",
            "figures, names, dates, or commitments. Output HTML only.",
          ].join("\n"),
        },
      ],
    },
    undefined,
    { runId: context.runId },
  );

  return {
    body: completion.content,
    model: completion.model,
    totalTokens: completion.usage.totalTokens,
  };
}

async function executeAgentAction(
  runId: string,
  context: AgentRunContext,
  config: AgentRunnerConfig,
  deps: AgentRunnerDeps,
): Promise<boolean> {
  const sourceDraft = await config.generate(context);

  let generated: AgentGenerated;
  let draftModel: string;
  let draftTotalTokens: number;
  try {
    const drafted = await draftWithModel(context, config, deps, sourceDraft);
    generated = { subject: sourceDraft.subject, body: drafted.body };
    draftModel = drafted.model;
    draftTotalTokens = drafted.totalTokens;
    deps.log(`workflow.${config.agentId}.model_drafted`, {
      runId,
      model: drafted.model,
      totalTokens: drafted.totalTokens,
    });
  } catch (error) {
    await deps.runs.transition(
      runId,
      "FAILED",
      `${config.stepPrefix}_MODEL_FAILED`,
      "worker:ai-gateway",
    );
    deps.log(`workflow.${config.agentId}.model_failed`, {
      runId,
      error: error instanceof Error ? error.message : String(error),
    });
    return false;
  }

  // Persisted regardless of mail-shaped or draft-only — previously a
  // draft-only agent's body was computed and then discarded, and a
  // mail-shaped agent's content only ever existed in the mail catcher, with
  // nothing in the platform itself recording what any run actually
  // produced. See docs/adrs/0009-persist-run-output.md.
  await db.insert(runOutputs).values({
    runId,
    kind: config.mailShaped ? "mail_draft" : "draft",
    subject: generated.subject,
    body: generated.body,
    model: draftModel,
    totalTokens: draftTotalTokens,
  });

  if (!config.mailShaped) {
    deps.log(`workflow.${config.agentId}.drafted`, {
      runId,
      subject: generated.subject,
    });
    return true;
  }

  const [approval] = await db
    .select({
      approvalId: approvalRequests.approvalId,
      action: approvalRequests.action,
    })
    .from(approvalRequests)
    .where(eq(approvalRequests.runId, runId))
    .limit(1);
  const action =
    approval?.action ?? protectedAction(context, config, deps, "policy-engine");
  const actionHash = hashProtectedAction(action);
  const [ledger] = await db
    .insert(actionLedger)
    .values({
      runId,
      approvalId: approval?.approvalId,
      connector: action.connector,
      operation: action.operation,
      target: action.target,
      idempotencyKey: runId,
      actionHash,
      riskTier: context.riskTier,
      state: "PENDING",
    })
    .onConflictDoNothing()
    .returning({ actionId: actionLedger.actionId });

  const actionId =
    ledger?.actionId ??
    (
      await db
        .select({ actionId: actionLedger.actionId })
        .from(actionLedger)
        .where(
          and(
            eq(actionLedger.connector, action.connector),
            eq(actionLedger.operation, action.operation),
            eq(actionLedger.idempotencyKey, runId),
          ),
        )
        .limit(1)
    )[0]?.actionId;
  if (!actionId)
    throw new Error(`Could not create action ledger entry for ${runId}`);

  const result = await deps.actionExecutor.executeWithGuarantees(
    deps.mailConnector,
    {
      connector: "mail",
      operation: config.operation,
      target: deps.notificationRecipient,
      parameters: {
        to: deps.notificationRecipient,
        subject: generated.subject,
        html: generated.body,
      },
      idempotencyKey: runId,
    },
    deps.mailConnectorConfig,
  );

  if (!result.success) {
    await db
      .update(actionLedger)
      .set({
        state: "FAILED",
        resultRef: result.error ?? "connector action failed",
      })
      .where(eq(actionLedger.actionId, actionId));
    await deps.runs.transition(
      runId,
      "FAILED",
      `${config.stepPrefix}_DELIVERY_FAILED`,
      `worker:${config.agentId}`,
    );
    deps.log(`workflow.${config.agentId}.delivery_failed`, {
      runId,
      error: result.error,
    });
    return false;
  }

  await db
    .update(actionLedger)
    .set({
      state: "SUCCEEDED",
      providerId:
        typeof result.data?.messageId === "string"
          ? result.data.messageId
          : null,
      resultRef: "connector:verified",
      verifiedAt: new Date(),
    })
    .where(eq(actionLedger.actionId, actionId));

  deps.log(`workflow.${config.agentId}.delivered`, {
    runId,
    messageId: result.data?.messageId,
  });
  return true;
}

function protectedAction(
  context: AgentRunContext,
  config: AgentRunnerConfig,
  deps: Pick<AgentRunnerDeps, "notificationRecipient">,
  policyVersion: string,
): ProtectedAction {
  return {
    connector: config.mailShaped ? "mail" : "internal",
    operation: config.operation,
    target: config.mailShaped
      ? deps.notificationRecipient
      : context.sourceAccount,
    arguments: { eventType: context.eventType },
    source_revision: context.eventType,
    policy_version: policyVersion,
  };
}
