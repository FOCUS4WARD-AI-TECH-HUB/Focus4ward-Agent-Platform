import { z } from "zod";

export const DiscoverySummarizerAgentDefinition = {
  agentId: "a10-discovery-summarizer",
  name: "Discovery Summarizer Agent",
  description:
    "Turns an authorized discovery call transcript into a concise problem statement, scope hypotheses, open questions and a CRM-ready summary",
  version: "1.0.0",
  ownerName: "Revenue Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["discovery.transcript.saved"],
  steps: [
    {
      stepType: "DISCOVERY_SUMMARIZE",
      description: "Draft a problem statement, scope hypotheses and open questions",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "DISCOVERY_PATCH_CRM",
      description: "Propose a CRM patch from the summary",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {},
};

export const DiscoveryRequestSchema = z.object({
  opportunityId: z.string().min(1).max(255),
  accountName: z.string().min(1).max(255),
  transcriptLength: z.number().int().nonnegative(),
  transcript: z.string().min(1).max(100_000).optional(),
  zoomMeetingId: z.string().min(1).max(255).optional(),
});

export type DiscoveryRequest = z.infer<typeof DiscoveryRequestSchema>;

export const DiscoverySummaryResultSchema = z.object({
  opportunityId: z.string(),
  accountName: z.string(),
  problemStatement: z.string(),
  scopeHypotheses: z.array(z.string()),
  openQuestions: z.array(z.string()),
  generatedAt: z.coerce.date(),
});

export type DiscoverySummaryResult = z.infer<typeof DiscoverySummaryResultSchema>;
