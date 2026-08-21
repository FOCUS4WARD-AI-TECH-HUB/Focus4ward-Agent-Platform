import { z } from "zod";
import { RunStatusSchema } from "./runtime";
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
