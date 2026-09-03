import { z } from "zod";

export const DailyBriefAgentDefinition = {
  agentId: "a12-daily-brief",
  name: "Daily Brief Agent",
  description: "Generates personalized daily briefs by aggregating and summarizing relevant information from various sources",
  version: "1.0.0",
  ownerName: "Operations Team",
  escalationOwner: "Product Manager",
  riskTier: "TIER_1_OBSERVE_DRAFT",
  triggerEventTypes: [
    "brief.requested",
    "brief.scheduled",
  ],
  steps: [
    {
      stepType: "BRIEF_COLLECT",
      description: "Collect data from configured sources",
      requiresApproval: false,
      estimatedDuration: 5000,
    },
    {
      stepType: "BRIEF_SUMMARIZE",
      description: "Summarize collected data using AI",
      requiresApproval: false,
      estimatedDuration: 10000,
    },
    {
      stepType: "BRIEF_FORMAT",
      description: "Format brief for delivery",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "BRIEF_DELIVER",
      description: "Deliver brief to recipient",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
  ],
  config: {
    sources: [
      "system_metrics",
      "agent_activity",
      "approval_queue",
      "recent_events",
    ],
    summaryLength: "medium",
    includeTrends: true,
    includeRecommendations: true,
    format: "markdown",
  },
};

export const BriefRequestSchema = z.object({
  briefId: z.string().uuid().optional(),
  userId: z.string().min(1).max(255),
  date: z.coerce.date().default(() => new Date()),
  sources: z.array(z.string()).optional(),
  format: z.enum(["markdown", "html", "plain"]).default("markdown"),
  includeTrends: z.boolean().default(true),
  includeRecommendations: z.boolean().default(true),
  recipientEmail: z.string().email().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type BriefRequest = z.infer<typeof BriefRequestSchema>;

export const BriefContentSchema = z.object({
  briefId: z.string().uuid(),
  userId: z.string(),
  date: z.coerce.date(),
  title: z.string(),
  summary: z.string(),
  sections: z.array(z.object({
    title: z.string(),
    content: z.string(),
    priority: z.enum(["high", "medium", "low"]),
  })),
  trends: z.array(z.object({
    metric: z.string(),
    change: z.number(),
    direction: z.enum(["up", "down", "stable"]),
  })).optional(),
  recommendations: z.array(z.object({
    title: z.string(),
    description: z.string(),
    priority: z.enum(["high", "medium", "low"]),
  })).optional(),
  generatedAt: z.coerce.date(),
  format: z.enum(["markdown", "html", "plain"]),
});

export type BriefContent = z.infer<typeof BriefContentSchema>;
