import { z } from "zod";

export const InboxTriageAgentDefinition = {
  agentId: "a13-inbox-triage",
  name: "Inbox Triage Agent",
  description: "Reads every message to info@focus4ward.ai, classifies urgency, routes via STAFF_DIRECTORY, and drafts a reply — never sent without human approval",
  version: "1.0.0",
  ownerName: "Customer Support",
  escalationOwner: "Support Manager",
  // TIER_3, not TIER_2: every outbound send is approval-gated with no
  // exceptions, per the pilot spec. TIER_2's built-in policy rules only
  // require approval for CONFIDENTIAL/RESTRICTED sensitivity, which would
  // have let a PUBLIC/INTERNAL-sensitivity message send unreviewed — see
  // docs/adrs/0007-a13-mailbox-and-approval-fix.md.
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: [
    "message.received",
    "email.received",
    "support.ticket.created",
  ],
  steps: [
    {
      stepType: "MESSAGE_ANALYZE",
      description: "Read the message from info@focus4ward.ai and analyze content and metadata",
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
      description: "Resolve the routing category against STAFF_DIRECTORY and queue the draft reply for approval",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
    {
      stepType: "TRIAGE_REPLY",
      description: "Send the approved reply and log the outcome to INBOX_SIGNALS",
      requiresApproval: true,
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
    // Routing keys resolved against STAFF_DIRECTORY at run time — not staff
    // names or addresses themselves, so nothing here needs to change when
    // the on-call rotation does.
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

/** The minimum message representation A-13 is allowed to read from info@focus4ward.ai. */
export const IncomingMessageEmailSchema = z.object({
  messageId: z.string().min(1).max(255),
  mailbox: z.literal("info@focus4ward.ai"),
  from: z.string().email(),
  subject: z.string().max(998).default(""),
  text: z.string().max(50_000).default(""),
  receivedAt: z.coerce.date(),
});
export type IncomingMessageEmail = z.infer<typeof IncomingMessageEmailSchema>;

/** One row of the STAFF_DIRECTORY workbook: maps a routing key (see routingRules above) to a named handler. */
export const StaffDirectoryRowSchema = z.object({
  handlerKey: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
});
export type StaffDirectoryRow = z.infer<typeof StaffDirectoryRowSchema>;

/** One row A-13 writes to INBOX_SIGNALS after a reply is sent — the record of what happened, not a queue. */
export const InboxSignalRowSchema = z.object({
  sourceMessageId: z.string().min(1),
  sender: z.string().min(1),
  subject: z.string(),
  category: z.enum(["urgent", "high_priority", "normal", "low_priority", "spam"]),
  urgency: z.enum(["high", "medium", "low"]),
  handlerKey: z.string(),
  handlerName: z.string().nullable(),
  requiresHumanReview: z.boolean(),
  repliedAt: z.string(),
});
export type InboxSignalRow = z.infer<typeof InboxSignalRowSchema>;
