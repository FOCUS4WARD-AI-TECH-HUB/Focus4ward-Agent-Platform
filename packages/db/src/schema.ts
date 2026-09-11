import {
  ACTION_OUTCOMES,
  AGENT_RISK_TIERS,
  AGENT_VERSION_STATUSES,
  APPROVAL_DECISIONS,
  EVENT_STATES,
  RUN_STATUSES,
  SENSITIVITY_LEVELS,
  STEP_STATUSES,
  type CanonicalEvent,
  type ProtectedAction,
} from "@f4w/contracts";
import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  numeric,
  pgSchema,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const runtimeSchema = pgSchema("runtime");
export const connectorsSchema = pgSchema("connectors");
export const opsSchema = pgSchema("ops");

export const agentRiskTier = runtimeSchema.enum(
  "agent_risk_tier",
  AGENT_RISK_TIERS,
);
export const agentVersionStatus = runtimeSchema.enum(
  "agent_version_status",
  AGENT_VERSION_STATUSES,
);
export const eventState = runtimeSchema.enum("event_state", EVENT_STATES);
export const runStatus = runtimeSchema.enum("run_status", RUN_STATUSES);
export const stepStatus = runtimeSchema.enum("step_status", STEP_STATUSES);
export const approvalDecision = runtimeSchema.enum(
  "approval_decision",
  APPROVAL_DECISIONS,
);
export const actionOutcome = runtimeSchema.enum(
  "action_outcome",
  ACTION_OUTCOMES,
);
export const sensitivityLevel = runtimeSchema.enum(
  "sensitivity_level",
  SENSITIVITY_LEVELS,
);

const auditColumns = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
};

export const agentDefinitions = runtimeSchema.table(
  "agent_definition",
  {
    agentId: text("agent_id").primaryKey(),
    name: text("name").notNull(),
    ownerName: text("owner_name").notNull(),
    escalationOwner: text("escalation_owner"),
    riskTier: agentRiskTier("risk_tier").notNull(),
    active: boolean("active").default(false).notNull(),
    ...auditColumns,
  },
  (table) => [index("agent_definition_owner_idx").on(table.ownerName)],
);

export const agentVersions = runtimeSchema.table(
  "agent_version",
  {
    agentVersionId: uuid("agent_version_id").defaultRandom().primaryKey(),
    agentId: text("agent_id")
      .notNull()
      .references(() => agentDefinitions.agentId, { onDelete: "restrict" }),
    version: integer("version").notNull(),
    status: agentVersionStatus("status").default("DRAFT").notNull(),
    configHash: text("config_hash").notNull(),
    definition: jsonb("definition").$type<Record<string, unknown>>().notNull(),
    releasedAt: timestamp("released_at", { withTimezone: true }),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("agent_version_agent_version_uq").on(
      table.agentId,
      table.version,
    ),
    check("agent_version_positive_ck", sql`${table.version} > 0`),
  ],
);

export const triggerSubscriptions = runtimeSchema.table(
  "trigger_subscription",
  {
    subscriptionId: uuid("subscription_id").defaultRandom().primaryKey(),
    agentVersionId: uuid("agent_version_id")
      .notNull()
      .references(() => agentVersions.agentVersionId, {
        onDelete: "restrict",
      }),
    eventType: text("event_type").notNull(),
    source: text("source"),
    active: boolean("active").default(true).notNull(),
    externalId: text("external_id"),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    cursor: text("cursor"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("trigger_subscription_version_event_source_uq").on(
      table.agentVersionId,
      table.eventType,
      table.source,
    ),
    index("trigger_subscription_dispatch_idx").on(
      table.eventType,
      table.source,
      table.active,
    ),
  ],
);

export const eventInbox = runtimeSchema.table(
  "event_inbox",
  {
    eventId: text("event_id").primaryKey(),
    eventType: text("event_type").notNull(),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull(),
    receivedAt: timestamp("received_at", { withTimezone: true }).notNull(),
    source: text("source").notNull(),
    sourceAccount: text("source_account").notNull(),
    sourceObjectId: text("source_object_id").notNull(),
    dedupeKey: text("dedupe_key").notNull(),
    correlationId: text("correlation_id"),
    schemaVersion: text("schema_version").notNull(),
    payloadRef: text("payload_ref").notNull(),
    payloadSha256: text("payload_sha256").notNull(),
    sensitivity: sensitivityLevel("sensitivity").notNull(),
    signatureVerified: boolean("signature_verified").notNull(),
    traceId: text("trace_id").notNull(),
    state: eventState("state").default("RECEIVED").notNull(),
    acceptedEnvelope: jsonb("accepted_envelope")
      .$type<CanonicalEvent>()
      .notNull(),
  },
  (table) => [
    uniqueIndex("event_inbox_source_dedupe_uq").on(
      table.source,
      table.dedupeKey,
    ),
    index("event_inbox_dispatch_idx").on(table.state, table.receivedAt),
    check(
      "event_inbox_chronology_ck",
      sql`${table.receivedAt} >= ${table.occurredAt}`,
    ),
    check(
      "event_inbox_payload_sha256_ck",
      sql`${table.payloadSha256} ~ '^[a-f0-9]{64}$'`,
    ),
    check("event_inbox_trace_id_ck", sql`${table.traceId} ~ '^[a-f0-9]{32}$'`),
  ],
);

export const workflowRuns = runtimeSchema.table(
  "workflow_run",
  {
    runId: uuid("run_id").defaultRandom().primaryKey(),
    eventId: text("event_id")
      .notNull()
      .references(() => eventInbox.eventId, { onDelete: "restrict" }),
    agentVersionId: uuid("agent_version_id")
      .notNull()
      .references(() => agentVersions.agentVersionId, {
        onDelete: "restrict",
      }),
    state: runStatus("state").default("RECEIVED").notNull(),
    riskTier: agentRiskTier("risk_tier").notNull(),
    correlationId: text("correlation_id"),
    startedAt: timestamp("started_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    currentSourceRevision: text("current_source_revision"),
    errorClass: text("error_class"),
    errorDetail: jsonb("error_detail").$type<Record<string, unknown>>(),
  },
  (table) => [
    uniqueIndex("workflow_run_event_agent_version_uq").on(
      table.eventId,
      table.agentVersionId,
    ),
    index("workflow_run_operations_idx").on(table.state, table.startedAt),
    index("workflow_run_agent_started_idx").on(
      table.agentVersionId,
      table.startedAt,
    ),
    index("workflow_run_correlation_idx").on(table.correlationId),
  ],
);

export const workflowSteps = runtimeSchema.table(
  "workflow_step",
  {
    stepId: uuid("step_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    sequence: integer("sequence").notNull(),
    attempt: integer("attempt").default(1).notNull(),
    stepType: text("step_type").notNull(),
    state: stepStatus("state").default("PENDING").notNull(),
    inputHash: text("input_hash"),
    outputHash: text("output_hash"),
    evidenceRef: text("evidence_ref"),
    errorClass: text("error_class"),
    actor: text("actor").notNull(),
    occurredAt: timestamp("occurred_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("workflow_step_run_sequence_attempt_uq").on(
      table.runId,
      table.sequence,
      table.attempt,
    ),
    check("workflow_step_sequence_ck", sql`${table.sequence} >= 0`),
    check("workflow_step_attempt_ck", sql`${table.attempt} > 0`),
  ],
);

export const approvalRequests = runtimeSchema.table(
  "approval_request",
  {
    approvalId: uuid("approval_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    actionHash: text("action_hash").notNull(),
    action: jsonb("action").$type<ProtectedAction>().notNull(),
    actionRef: text("action_ref"),
    contextRevision: text("context_revision").notNull(),
    riskTier: agentRiskTier("risk_tier").notNull(),
    reason: text("reason").notNull(),
    requiredRole: text("required_role"),
    requiredUserId: uuid("required_user_id"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("approval_request_run_action_uq").on(
      table.runId,
      table.actionHash,
    ),
    index("approval_request_queue_idx").on(
      table.requiredUserId,
      table.expiresAt,
    ),
    check(
      "approval_request_action_hash_ck",
      sql`${table.actionHash} ~ '^[a-f0-9]{64}$'`,
    ),
  ],
);

export const approvalDecisions = runtimeSchema.table(
  "approval_decision_record",
  {
    decisionId: uuid("decision_id").defaultRandom().primaryKey(),
    approvalId: uuid("approval_id")
      .notNull()
      .references(() => approvalRequests.approvalId, {
        onDelete: "restrict",
      }),
    actor: text("actor").notNull(),
    decision: approvalDecision("decision").notNull(),
    decidedAt: timestamp("decided_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    comment: text("comment"),
    editedOutputRef: text("edited_output_ref"),
  },
  (table) => [
    uniqueIndex("approval_decision_one_per_request_uq").on(table.approvalId),
  ],
);

export const actionLedger = runtimeSchema.table(
  "action_ledger",
  {
    actionId: uuid("action_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    approvalId: uuid("approval_id").references(
      () => approvalRequests.approvalId,
      { onDelete: "restrict" },
    ),
    connector: text("connector").notNull(),
    operation: text("operation").notNull(),
    target: text("target").notNull(),
    idempotencyKey: text("idempotency_key").notNull(),
    actionHash: text("action_hash").notNull(),
    riskTier: agentRiskTier("risk_tier").notNull(),
    state: actionOutcome("state").default("PENDING").notNull(),
    providerId: text("provider_id"),
    resultRef: text("result_ref"),
    requestedAt: timestamp("requested_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("action_ledger_connector_operation_key_uq").on(
      table.connector,
      table.operation,
      table.idempotencyKey,
    ),
    check(
      "action_ledger_action_hash_ck",
      sql`${table.actionHash} ~ '^[a-f0-9]{64}$'`,
    ),
  ],
);

/**
 * The actual generated content of a run — the subject/body an agent drafted,
 * kept inline rather than referenced by URI like `artifacts` (which points
 * at external blob storage this platform doesn't have built). Without this
 * table, `apps/worker/src/agent-runner.ts` computed a draft, sent it (for
 * mail-shaped agents) or logged only its subject (for draft-only agents),
 * and then discarded the body — a run could complete successfully with no
 * way to see what it actually produced anywhere in the platform.
 */
export const runOutputs = runtimeSchema.table(
  "run_output",
  {
    outputId: uuid("output_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    kind: text("kind").notNull(),
    subject: text("subject"),
    body: text("body"),
    model: text("model"),
    totalTokens: integer("total_tokens"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("run_output_run_created_idx").on(table.runId, table.createdAt)],
);

export const outboxEvents = runtimeSchema.table(
  "outbox_event",
  {
    outboxId: uuid("outbox_id").defaultRandom().primaryKey(),
    eventType: text("event_type").notNull(),
    aggregateType: text("aggregate_type").notNull(),
    aggregateId: text("aggregate_id").notNull(),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    attempts: integer("attempts").default(0).notNull(),
    lastError: text("last_error"),
  },
  (table) => [
    index("outbox_event_unpublished_idx").on(
      table.publishedAt,
      table.createdAt,
    ),
    check("outbox_event_attempts_ck", sql`${table.attempts} >= 0`),
  ],
);

export const auditEvents = runtimeSchema.table(
  "audit_event",
  {
    auditId: uuid("audit_id").defaultRandom().primaryKey(),
    runId: uuid("run_id").references(() => workflowRuns.runId, {
      onDelete: "set null",
    }),
    actor: text("actor").notNull(),
    action: text("action").notNull(),
    target: text("target"),
    environment: text("environment").notNull(),
    occurredAt: timestamp("occurred_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    detail: jsonb("detail").$type<Record<string, unknown>>(),
    evidenceHash: text("evidence_hash"),
    traceId: text("trace_id"),
  },
  (table) => [
    index("audit_event_run_time_idx").on(table.runId, table.occurredAt),
  ],
);

export const artifacts = runtimeSchema.table(
  "artifact",
  {
    artifactId: uuid("artifact_id").defaultRandom().primaryKey(),
    runId: uuid("run_id").references(() => workflowRuns.runId, {
      onDelete: "restrict",
    }),
    artifactType: text("artifact_type").notNull(),
    uri: text("uri").notNull(),
    sha256: text("sha256").notNull(),
    sensitivity: sensitivityLevel("sensitivity").notNull(),
    retentionClass: text("retention_class").notNull(),
    sourceRevision: text("source_revision"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("artifact_uri_revision_uq").on(table.uri, table.sourceRevision),
    check("artifact_sha256_ck", sql`${table.sha256} ~ '^[a-f0-9]{64}$'`),
  ],
);

export const promptVersions = runtimeSchema.table(
  "prompt_version",
  {
    promptVersionId: uuid("prompt_version_id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    version: integer("version").notNull(),
    templateHash: text("template_hash").notNull(),
    outputSchema: jsonb("output_schema")
      .$type<Record<string, unknown>>()
      .notNull(),
    evalSetRef: text("eval_set_ref").notNull(),
    status: agentVersionStatus("status").default("DRAFT").notNull(),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("prompt_version_name_version_uq").on(table.name, table.version),
  ],
);

export const evaluationResults = runtimeSchema.table(
  "evaluation_result",
  {
    evaluationId: uuid("evaluation_id").defaultRandom().primaryKey(),
    agentVersionId: uuid("agent_version_id")
      .notNull()
      .references(() => agentVersions.agentVersionId, {
        onDelete: "restrict",
      }),
    promptVersionId: uuid("prompt_version_id").references(
      () => promptVersions.promptVersionId,
      { onDelete: "restrict" },
    ),
    caseId: text("case_id").notNull(),
    grader: text("grader").notNull(),
    score: numeric("score", { precision: 8, scale: 5 }).notNull(),
    passed: boolean("passed").notNull(),
    evidenceRef: text("evidence_ref").notNull(),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("evaluation_result_version_case_grader_uq").on(
      table.agentVersionId,
      table.caseId,
      table.grader,
    ),
  ],
);

export const businessRecordLinks = runtimeSchema.table(
  "business_record_link",
  {
    linkId: uuid("link_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    system: text("system").notNull(),
    objectType: text("object_type").notNull(),
    objectId: text("object_id").notNull(),
    revision: text("revision"),
    url: text("url"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("business_record_link_run_object_uq").on(
      table.runId,
      table.system,
      table.objectType,
      table.objectId,
    ),
  ],
);

export const escalations = runtimeSchema.table("escalation", {
  escalationId: uuid("escalation_id").defaultRandom().primaryKey(),
  runId: uuid("run_id")
    .notNull()
    .references(() => workflowRuns.runId, { onDelete: "restrict" }),
  owner: text("owner").notNull(),
  reason: text("reason").notNull(),
  severity: text("severity").notNull(),
  dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  ...auditColumns,
});

export const costLedger = runtimeSchema.table(
  "cost_ledger",
  {
    costId: uuid("cost_id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => workflowRuns.runId, { onDelete: "restrict" }),
    provider: text("provider").notNull(),
    unit: text("unit").notNull(),
    quantity: numeric("quantity", { precision: 20, scale: 6 }).notNull(),
    amount: numeric("amount", { precision: 20, scale: 6 }).notNull(),
    currency: text("currency").notNull(),
    // True when this request only succeeded after the AI gateway's provider
    // router moved past one or more earlier providers in the resilience
    // chain (Gemini -> OpenRouter -> Mistral -> DeepSeek) due to a transient
    // failure (429/503/etc). `provider` above already names which provider
    // this row's usage/cost actually belongs to; this just distinguishes
    // "the primary handled it" from "a fallback had to."
    fallback: boolean("fallback").default(false).notNull(),
    ...auditColumns,
  },
  (table) => [
    check("cost_ledger_quantity_ck", sql`${table.quantity} >= 0`),
    check("cost_ledger_amount_ck", sql`${table.amount} >= 0`),
  ],
);

export const connectorConnections = connectorsSchema.table(
  "connector_connection",
  {
    connectionId: uuid("connection_id").defaultRandom().primaryKey(),
    environment: text("environment").notNull(),
    provider: text("provider").notNull(),
    resource: text("resource").notNull(),
    ownerName: text("owner_name").notNull(),
    capabilities: jsonb("capabilities")
      .$type<Record<string, unknown>>()
      .notNull(),
    secretRef: text("secret_ref").notNull(),
    status: text("status").default("pending").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    lastVerifiedAt: timestamp("last_verified_at", { withTimezone: true }),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("connector_connection_environment_resource_uq").on(
      table.environment,
      table.provider,
      table.resource,
    ),
  ],
);

export const connectorCursors = connectorsSchema.table(
  "connector_cursor",
  {
    cursorId: uuid("cursor_id").defaultRandom().primaryKey(),
    connectionId: uuid("connection_id")
      .notNull()
      .references(() => connectorConnections.connectionId, {
        onDelete: "restrict",
      }),
    scope: text("scope").notNull(),
    cursor: text("cursor").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    lastVerifiedAt: timestamp("last_verified_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("connector_cursor_connection_scope_uq").on(
      table.connectionId,
      table.scope,
    ),
  ],
);

export const incidents = opsSchema.table("incident", {
  incidentId: uuid("incident_id").defaultRandom().primaryKey(),
  runId: uuid("run_id"),
  severity: text("severity").notNull(),
  category: text("category").notNull(),
  owner: text("owner").notNull(),
  title: text("title").notNull(),
  detail: jsonb("detail").$type<Record<string, unknown>>(),
  openedAt: timestamp("opened_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  postmortemRef: text("postmortem_ref"),
});
