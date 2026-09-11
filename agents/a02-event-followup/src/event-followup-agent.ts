import { z } from "zod";

export const EventFollowupAgentDefinition = {
  agentId: "a02-event-followup",
  name: "Event Follow-up Agent",
  description:
    "Sends controlled event reminders, attendance links, post-event resources and next-offer sequences based on approved segments and timing",
  version: "1.0.0",
  ownerName: "Revenue Team",
  escalationOwner: "Revenue Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: [
    "event.registration.approved",
    "event.reminder.due",
    "event.completed",
  ],
  steps: [
    {
      stepType: "FOLLOWUP_LOAD_SEGMENT",
      description: "Load the approved registration segment and timing window",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "FOLLOWUP_DRAFT",
      description: "Draft the reminder or follow-up sequence from approved templates",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "FOLLOWUP_SEND",
      description: "Send the approved sequence to the segment",
      requiresApproval: true,
      estimatedDuration: 1500,
    },
  ],
  config: {
    sequenceSteps: ["reminder", "attendance_link", "post_event_resources", "next_offer"],
  },
};

export const EventFollowupRequestSchema = z.object({
  eventId: z.string().min(1).max(255),
  eventName: z.string().min(1).max(255),
  sequenceStep: z.enum(["reminder", "attendance_link", "post_event_resources", "next_offer"]),
  registrantCount: z.number().int().nonnegative(),
});

export type EventFollowupRequest = z.infer<typeof EventFollowupRequestSchema>;

export const EventFollowupResultSchema = z.object({
  eventId: z.string(),
  eventName: z.string(),
  sequenceStep: z.string(),
  registrantCount: z.number().int().nonnegative(),
  suppressedCount: z.number().int().nonnegative(),
  ctaUrl: z.string(),
  generatedAt: z.coerce.date(),
});

export type EventFollowupResult = z.infer<typeof EventFollowupResultSchema>;
