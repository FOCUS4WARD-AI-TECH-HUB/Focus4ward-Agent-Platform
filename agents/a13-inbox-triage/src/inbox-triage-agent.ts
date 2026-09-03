import { z } from "zod";

export const InboxTriageAgentDefinition = {
  agentId: "a13-inbox-triage",
  name: "Inbox Triage Agent",
  description: "Automatically triages incoming messages, categorizes them by urgency and importance, and routes them to appropriate handlers",
  version: "1.0.0",
  ownerName: "Customer Support",
  escalationOwner: "Support Manager",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  triggerEventTypes: [
    "message.received",
    "email.received",
    "support.ticket.created",
  ],
  steps: [
    {
      stepType: "MESSAGE_ANALYZE",
      description: "Analyze message content and metadata",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "TRIAGE_CLASSIFY",
      description: "Classify message by category and priority",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "TRIAGE_ROUTE",
      description: "Route message to appropriate handler",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "TRIAGE_ACKNOWLEDGE",
      description: "Send acknowledgment to sender",
      requiresApproval: false,
      estimatedDuration: 500,
    },
  ],
  config: {
    categories: [
      "urgent",
      "high_priority",
      "normal",
      "low_priority",
      "spam",
    ],
    routingRules: {
      urgent: "on_call_team",
      high_priority: "senior_support",
      normal: "support_team",
      low_priority: "auto_response",
      spam: "quarantine",
    },
    autoResponseEnabled: true,
    spamDetectionEnabled: true,
  },
};

export const MessageSchema = z.object({
  messageId: z.string().uuid().optional(),
  sender: z.string().min(1).max(255),
  recipient: z.string().min(1).max(255),
  subject: z.string().min(1).max(500),
  body: z.string().min(1).max(10000),
  timestamp: z.coerce.date(),
  priority: z.enum(["urgent", "high", "normal", "low"]).optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type Message = z.infer<typeof MessageSchema>;

export const TriageResultSchema = z.object({
  messageId: z.string().uuid(),
  category: z.enum(["urgent", "high_priority", "normal", "low_priority", "spam"]),
  confidence: z.number().min(0).max(1),
  suggestedHandler: z.string(),
  requiresHumanReview: z.boolean(),
  triageReason: z.string(),
  processingTime: z.number().int().nonnegative(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type TriageResult = z.infer<typeof TriageResultSchema>;
