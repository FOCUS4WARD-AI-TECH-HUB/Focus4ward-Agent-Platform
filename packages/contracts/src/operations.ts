import { z } from "zod";
import { AgentRiskTierSchema, AgentVersionStatusSchema, RunStatusSchema } from "./runtime";
import { RunSummarySchema } from "./runs";

export const OPERATIONS_WINDOWS = ["24h", "7d", "30d"] as const;
export const OperationsWindowSchema = z.enum(OPERATIONS_WINDOWS);
export type OperationsWindow = z.infer<typeof OperationsWindowSchema>;

export const OperationsOverviewQuerySchema = z
  .object({
    window: OperationsWindowSchema.default("24h"),
  })
  .strict();

export const RunStateCountSchema = z.object({
  state: RunStatusSchema,
  count: z.number().int().nonnegative(),
});

export const AgentRunCountSchema = z.object({
  agentId: z.string().min(1),
  agentName: z.string().min(1),
  count: z.number().int().nonnegative(),
  failed: z.number().int().nonnegative(),
  active: z.number().int().nonnegative(),
});

export const OperationsOverviewResponseSchema = z.object({
  generatedAt: z.iso.datetime({ offset: true }),
  window: OperationsWindowSchema,
  totals: z.object({
    runs: z.number().int().nonnegative(),
    active: z.number().int().nonnegative(),
    completed: z.number().int().nonnegative(),
    failed: z.number().int().nonnegative(),
    waitingApproval: z.number().int().nonnegative(),
  }),
  byState: z.array(RunStateCountSchema),
  byAgent: z.array(AgentRunCountSchema),
  recentRuns: z.array(RunSummarySchema).max(10),
});

export type OperationsOverviewResponse = z.infer<
  typeof OperationsOverviewResponseSchema
>;

/**
 * The full registered fleet — every agent in agent_definition, not only
 * ones with run history. OperationsOverviewResponse.byAgent is derived from
 * workflow_run and silently omits an agent that has never run; this is the
 * registry-backed view "how many agents exist and are they configured
 * correctly" needs instead.
 */
export const AgentCatalogEntrySchema = z.object({
  agentId: z.string().min(1),
  agentName: z.string().min(1),
  ownerName: z.string().min(1),
  escalationOwner: z.string().nullable(),
  riskTier: AgentRiskTierSchema,
  active: z.boolean(),
  agentVersion: z.number().int().positive().nullable(),
  versionStatus: AgentVersionStatusSchema.nullable(),
  purpose: z.string().nullable(),
  allowedEffects: z.array(z.string()),
  releasedAt: z.iso.datetime({ offset: true }).nullable(),
  stats: z.object({
    totalRuns: z.number().int().nonnegative(),
    active: z.number().int().nonnegative(),
    completed: z.number().int().nonnegative(),
    failed: z.number().int().nonnegative(),
    lastRunAt: z.iso.datetime({ offset: true }).nullable(),
    /** The current operational outcome; historical failure totals remain available above. */
    latestRunState: RunStatusSchema.nullable(),
  }),
});
export type AgentCatalogEntry = z.infer<typeof AgentCatalogEntrySchema>;

export const AgentCatalogResponseSchema = z.object({
  generatedAt: z.iso.datetime({ offset: true }),
  agents: z.array(AgentCatalogEntrySchema),
});
export type AgentCatalogResponse = z.infer<typeof AgentCatalogResponseSchema>;

/**
 * Read-only AI-gateway status — which provider each agent's drafting step
 * runs against, and whether that choice actually has a key configured.
 * Never carries a key or any part of one; `configured` is presence-only.
 */
export const AiProviderStatusSchema = z.object({
  provider: z.string().min(1),
  configured: z.boolean(),
  isDefault: z.boolean(),
  model: z.string().nullable(),
});
export type AiProviderStatus = z.infer<typeof AiProviderStatusSchema>;

export const AiProviderUsageSchema = z.object({
  provider: z.string().min(1),
  runs: z.number().int().nonnegative(),
  totalTokens: z.number().nonnegative(),
  totalCost: z.number().nonnegative(),
  currency: z.string().min(1),
});
export type AiProviderUsage = z.infer<typeof AiProviderUsageSchema>;

export const SystemStatusResponseSchema = z.object({
  generatedAt: z.iso.datetime({ offset: true }),
  window: OperationsWindowSchema,
  defaultProvider: z.string().nullable(),
  aiProviders: z.array(AiProviderStatusSchema),
  usage: z.array(AiProviderUsageSchema),
});
export type SystemStatusResponse = z.infer<typeof SystemStatusResponseSchema>;
