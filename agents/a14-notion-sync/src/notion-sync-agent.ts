import { z } from "zod";

export const NotionSyncAgentDefinition = {
  agentId: "a14-notion-sync",
  name: "Notion Sync Agent",
  description:
    "Mirrors approved workbook data to Notion dashboards nightly, detects drift and executes only narrowly approved writeback lanes",
  version: "1.0.0",
  ownerName: "Systems Team",
  escalationOwner: "Systems Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["schedule.notion_sync.due"],
  steps: [
    {
      stepType: "SYNC_DIFF",
      description: "Diff workbook exports against the last known Notion state",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "SYNC_MIRROR",
      description: "Mirror the one-way workbook-to-Notion changes",
      requiresApproval: true,
      estimatedDuration: 2000,
    },
  ],
  config: {
    writebackDefault: "deny",
  },
};

export const SyncRequestSchema = z.object({
  runDate: z.coerce.date(),
  recordCount: z.number().int().nonnegative(),
});

export type SyncRequest = z.infer<typeof SyncRequestSchema>;

export const SyncResultSchema = z.object({
  runDate: z.coerce.date(),
  recordCount: z.number().int().nonnegative(),
  upserted: z.number().int().nonnegative(),
  rejectedWriteback: z.number().int().nonnegative(),
  generatedAt: z.coerce.date(),
});

export type SyncResult = z.infer<typeof SyncResultSchema>;
