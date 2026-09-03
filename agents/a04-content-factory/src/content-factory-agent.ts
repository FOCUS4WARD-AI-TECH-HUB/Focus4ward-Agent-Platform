import { z } from "zod";

export const ContentFactoryAgentDefinition = {
  agentId: "a04-content-factory",
  name: "Content Factory Agent",
  description:
    "Turns an approved campaign brief and brand kit into channel-specific draft assets while preserving brand and founder-voice controls",
  version: "1.0.0",
  ownerName: "Marketing Team",
  escalationOwner: "Revenue Team",
  riskTier: "TIER_1_OBSERVE_DRAFT",
  triggerEventTypes: ["campaign.brief.approved", "campaign.brief.updated"],
  steps: [
    {
      stepType: "CONTENT_LOAD_BRIEF",
      description: "Load the approved campaign brief and brand kit",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "CONTENT_DRAFT",
      description: "Draft channel-specific assets from the brief",
      requiresApproval: false,
      estimatedDuration: 4000,
    },
  ],
  config: {
    channels: ["blog", "social", "email", "video_script"],
  },
};

export const ContentBriefRequestSchema = z.object({
  campaignId: z.string().min(1).max(255),
  campaignName: z.string().min(1).max(255),
  objective: z.string().min(1).max(500),
  channels: z.array(z.string()).min(1),
});

export type ContentBriefRequest = z.infer<typeof ContentBriefRequestSchema>;

export const ContentAssetSchema = z.object({
  channel: z.string(),
  headline: z.string(),
  draft: z.string(),
});

export type ContentAsset = z.infer<typeof ContentAssetSchema>;

export const ContentPackageResultSchema = z.object({
  campaignId: z.string(),
  campaignName: z.string(),
  assets: z.array(ContentAssetSchema),
  generatedAt: z.coerce.date(),
});

export type ContentPackageResult = z.infer<typeof ContentPackageResultSchema>;
