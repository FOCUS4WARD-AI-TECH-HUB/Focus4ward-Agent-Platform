import { z } from "zod";

export const AvatarClassProductionAgentDefinition = {
  agentId: "a06-avatar-class-production",
  name: "Avatar Class Production Agent",
  description:
    "Coordinates the class-production state machine from approved curriculum through script, slides, avatar render, QA, metadata and publication readiness",
  version: "1.0.0",
  maturity: "BUILD",
  ownerName: "Academy Team",
  escalationOwner: "Systems Team",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  triggerEventTypes: ["class.production.entered", "class.component.status_changed"],
  steps: [
    {
      stepType: "CLASS_LOAD_CURRICULUM",
      description: "Load the approved curriculum outline and templates",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "CLASS_COORDINATE",
      description: "Advance component statuses (script, slides, render, QA, metadata)",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
  ],
  config: {
    components: ["script", "slides", "avatar_render", "qa", "metadata"],
  },
};

export const ClassProductionRequestSchema = z.object({
  classId: z.string().min(1).max(255),
  className: z.string().min(1).max(255),
  productionReady: z.boolean().default(false),
  approvedCurriculumVersion: z.string().min(1).max(50).optional(),
});

export type ClassProductionRequest = z.infer<typeof ClassProductionRequestSchema>;

export const ComponentStatusSchema = z.object({
  component: z.string(),
  status: z.enum(["pending", "in_progress", "blocked", "draft_ready"]),
});

export type ComponentStatus = z.infer<typeof ComponentStatusSchema>;

export const ClassProductionResultSchema = z.object({
  classId: z.string(),
  className: z.string(),
  components: z.array(ComponentStatusSchema),
  publicationReady: z.boolean(),
  generatedAt: z.coerce.date(),
  blockedReason: z.string().optional(),
});

export type ClassProductionResult = z.infer<typeof ClassProductionResultSchema>;
