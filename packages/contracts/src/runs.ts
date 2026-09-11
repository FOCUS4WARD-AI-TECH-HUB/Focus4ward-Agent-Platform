import { z } from "zod";
import {
  ActionOutcomeSchema,
  AgentRiskTierSchema,
  ApprovalDecisionSchema,
  RunStatusSchema,
  StepStatusSchema,
} from "./runtime";

const IsoDateTimeSchema = z.iso.datetime({ offset: true });
const NullableIsoDateTimeSchema = IsoDateTimeSchema.nullable();
const JsonObjectSchema = z.record(z.string(), z.unknown());

export const RunListQuerySchema = z
  .object({
    limit: z.coerce.number().int().min(1).max(100).default(50),
    state: RunStatusSchema.optional(),
    agent_id: z.string().trim().min(1).max(120).optional(),
    owner: z.string().trim().min(1).max(160).optional(),
    started_from: IsoDateTimeSchema.optional(),
    started_to: IsoDateTimeSchema.optional(),
    correlation_id: z.string().trim().min(1).max(256).optional(),
    cursor: z.string().trim().min(1).max(512).optional(),
  })
  .strict()
  .refine(
    (query) =>
      !query.started_from ||
      !query.started_to ||
      Date.parse(query.started_from) <= Date.parse(query.started_to),
    {
      message: "started_from must be earlier than or equal to started_to",
      path: ["started_to"],
    },
  );

export type RunListQuery = z.infer<typeof RunListQuerySchema>;

export const RunSummarySchema = z.object({
  runId: z.uuid(),
  eventId: z.string().min(1),
  eventType: z.string().min(1),
  agentId: z.string().min(1),
  agentName: z.string().min(1),
  agentOwner: z.string().min(1),
  agentVersion: z.number().int().positive(),
  state: RunStatusSchema,
  riskTier: AgentRiskTierSchema,
  correlationId: z.string().nullable(),
  startedAt: IsoDateTimeSchema,
  completedAt: NullableIsoDateTimeSchema,
  errorClass: z.string().nullable(),
});

export type RunSummary = z.infer<typeof RunSummarySchema>;

export const RunListResponseSchema = z.object({
  items: z.array(RunSummarySchema),
  next_cursor: z.string().nullable(),
});

export type RunListResponse = z.infer<typeof RunListResponseSchema>;

export const RunDetailRecordSchema = RunSummarySchema.extend({
  source: z.string().min(1),
  currentSourceRevision: z.string().nullable(),
  errorDetail: JsonObjectSchema.nullable(),
});

export const RunStepSchema = z.object({
  stepId: z.uuid(),
  runId: z.uuid(),
  sequence: z.number().int().nonnegative(),
  attempt: z.number().int().positive(),
  stepType: z.string().min(1),
  state: StepStatusSchema,
  inputHash: z.string().nullable(),
  outputHash: z.string().nullable(),
  evidenceRef: z.string().nullable(),
  errorClass: z.string().nullable(),
  actor: z.string().min(1),
  occurredAt: IsoDateTimeSchema,
});

export const RunApprovalSchema = z.object({
  approvalId: z.uuid(),
  actionHash: z.string().min(1),
  contextRevision: z.string().min(1),
  riskTier: AgentRiskTierSchema,
  reason: z.string().min(1),
  requiredRole: z.string().nullable(),
  requiredUserId: z.uuid().nullable(),
  expiresAt: IsoDateTimeSchema,
  createdAt: IsoDateTimeSchema,
  decision: ApprovalDecisionSchema.nullable(),
  decisionActor: z.string().nullable(),
  decidedAt: NullableIsoDateTimeSchema,
});

export const RunActionSchema = z.object({
  actionId: z.uuid(),
  runId: z.uuid(),
  approvalId: z.uuid().nullable(),
  connector: z.string().min(1),
  operation: z.string().min(1),
  target: z.string().min(1),
  idempotencyKey: z.string().min(1),
  actionHash: z.string().min(1),
  riskTier: AgentRiskTierSchema,
  state: ActionOutcomeSchema,
  providerId: z.string().nullable(),
  resultRef: z.string().nullable(),
  requestedAt: IsoDateTimeSchema,
  verifiedAt: NullableIsoDateTimeSchema,
});

export const RunOutputSchema = z.object({
  outputId: z.uuid(),
  runId: z.uuid(),
  kind: z.string().min(1),
  subject: z.string().nullable(),
  body: z.string().nullable(),
  model: z.string().nullable(),
  totalTokens: z.number().int().nonnegative().nullable(),
  createdAt: IsoDateTimeSchema,
});

export const RunAuditEntrySchema = z.object({
  auditId: z.uuid(),
  runId: z.uuid().nullable(),
  actor: z.string().min(1),
  action: z.string().min(1),
  target: z.string().nullable(),
  environment: z.string().min(1),
  occurredAt: IsoDateTimeSchema,
  detail: JsonObjectSchema.nullable(),
  evidenceHash: z.string().nullable(),
  traceId: z.string().nullable(),
});

export const RunDetailResponseSchema = z.object({
  run: RunDetailRecordSchema,
  steps: z.array(RunStepSchema),
  approvals: z.array(RunApprovalSchema),
  actions: z.array(RunActionSchema),
  outputs: z.array(RunOutputSchema),
  audit: z.array(RunAuditEntrySchema),
  redactedFields: z.array(z.string()),
});

export type RunDetailResponse = z.infer<typeof RunDetailResponseSchema>;
