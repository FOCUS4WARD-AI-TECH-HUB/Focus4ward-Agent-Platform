import { z } from "zod";

export const RepurposingAgentDefinition = {
  agentId: "a05-repurposing",
  name: "Repurposing Agent",
  description:
    "Converts an approved recording and transcript into a traceable set of clips, articles, newsletter items and social drafts",
  version: "1.0.0",
  ownerName: "Marketing Team",
  escalationOwner: "Revenue Team",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  triggerEventTypes: ["recording.ingested"],
  steps: [
    {
      stepType: "REPURPOSE_VALIDATE_CONSENT",
      description: "Confirm consent and usage-rights metadata on the source recording",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "REPURPOSE_DRAFT",
      description: "Draft clips, article, newsletter item and social variants",
      requiresApproval: false,
      estimatedDuration: 5000,
    },
  ],
  config: {
    outputTypes: ["clip", "article", "newsletter", "social"],
  },
};

export const RecordingRequestSchema = z.object({
  recordingId: z.string().min(1).max(255),
  title: z.string().min(1).max(255),
  durationMinutes: z.number().int().positive(),
  consentConfirmed: z.boolean(),
  /** Transcript obtained from Zoom or a Drive file; no recording is processed without it. */
  transcript: z.string().min(1).max(100_000).optional(),
  source: z.enum(["zoom", "google-drive"]).optional(),
});

export type RecordingRequest = z.infer<typeof RecordingRequestSchema>;

export const RepurposedItemSchema = z.object({
  outputType: z.string(),
  title: z.string(),
  summary: z.string(),
});

export type RepurposedItem = z.infer<typeof RepurposedItemSchema>;

export const RepurposingResultSchema = z.object({
  recordingId: z.string(),
  title: z.string(),
  consentConfirmed: z.boolean(),
  items: z.array(RepurposedItemSchema),
  generatedAt: z.coerce.date(),
  source: z.enum(["zoom", "google-drive"]).optional(),
});

export type RepurposingResult = z.infer<typeof RepurposingResultSchema>;
