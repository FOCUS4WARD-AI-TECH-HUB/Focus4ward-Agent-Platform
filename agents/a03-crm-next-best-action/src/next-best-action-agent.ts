import { z } from "zod";

export const NextBestActionAgentDefinition = {
  agentId: "a03-crm-next-best-action",
  name: "CRM Next-Best-Action Agent",
  description:
    "Summarizes account context and recommends a bounded, evidence-linked next sales action for each active opportunity",
  version: "1.0.0",
  maturity: "BUILD",
  enabledForLiveWorkbookEvents: false,
  ownerName: "Revenue Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  triggerEventTypes: ["schedule.pipeline_digest.due", "workbook.consulting_crm.row_updated"],
  steps: [
    {
      stepType: "NBA_LOAD_PIPELINE",
      description: "Load active opportunities and prior context",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "NBA_RECOMMEND",
      description: "Recommend a next action and due date per opportunity",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "NBA_DIGEST",
      description: "Compile the daily pipeline digest",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
  ],
  config: {
    maxRecommendationsPerDigest: 10,
    // Real-time updates are coalesced before the agent reads the row. This
    // agent only recommends; it has no CRM/workbook write operation.
    rowUpdateDebounceMs: 60_000,
    permittedChangedFields: ["stage", "last_activity_at", "next_step", "close_date"],
    writeBackAllowed: false,
  },
};

export const PipelineDigestRequestSchema = z.object({
  date: z.coerce.date(),
  opportunityCount: z.number().int().nonnegative(),
});

export type PipelineDigestRequest = z.infer<typeof PipelineDigestRequestSchema>;

export const RecommendationSchema = z.object({
  opportunityId: z.string(),
  accountName: z.string(),
  recommendedAction: z.string(),
  dueDate: z.coerce.date(),
  confidence: z.number().min(0).max(1),
  missingInformation: z.array(z.string()),
});

export type Recommendation = z.infer<typeof RecommendationSchema>;

export const PipelineDigestResultSchema = z.object({
  date: z.coerce.date(),
  opportunityCount: z.number().int().nonnegative(),
  recommendations: z.array(RecommendationSchema),
  generatedAt: z.coerce.date(),
});

export type PipelineDigestResult = z.infer<typeof PipelineDigestResultSchema>;
