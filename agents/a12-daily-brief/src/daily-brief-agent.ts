import { z } from "zod";

export const DailyBriefAgentDefinition = {
  agentId: "a12-daily-brief",
  name: "Daily Brief Agent",
  description: "Reads DAILY_ASSIGNMENTS, DAILY_ACTIONS and CALENDAR_LIVE and drafts the daily operational brief for Enock to review before it goes out",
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
      description: "Read DAILY_ASSIGNMENTS, DAILY_ACTIONS and CALENDAR_LIVE",
      requiresApproval: false,
      estimatedDuration: 5000,
    },
    {
      stepType: "BRIEF_SUMMARIZE",
      description: "Summarize the day's assignments, actions and calendar",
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
    // Each name is a workbook @f4w/workbook-gateway's WorkbookConnector can
    // address (see packages/workbook-gateway/src/workbook-connector.ts's
    // KNOWN_WORKBOOKS) — not a free-text source label.
    sources: ["DAILY_ASSIGNMENTS", "DAILY_ACTIONS", "CALENDAR_LIVE"],
    summaryLength: "medium",
    includeRecommendations: true,
    format: "markdown",
  },
};

/** One row of the DAILY_ASSIGNMENTS workbook. Extra columns are ignored, not rejected — the workbook is the source of truth for its own shape. */
export const AssignmentRowSchema = z.object({
  assignee: z.string().min(1),
  task: z.string().min(1),
  status: z.enum(["open", "in_progress", "done", "blocked"]),
  dueDate: z.string().optional(),
});
export type AssignmentRow = z.infer<typeof AssignmentRowSchema>;

/** One row of the DAILY_ACTIONS workbook. */
export const ActionRowSchema = z.object({
  action: z.string().min(1),
  owner: z.string().min(1),
  status: z.enum(["open", "in_progress", "done", "blocked"]),
  priority: z.enum(["high", "medium", "low"]).default("medium"),
});
export type ActionRow = z.infer<typeof ActionRowSchema>;

/** One row of the CALENDAR_LIVE workbook. */
export const CalendarEventRowSchema = z.object({
  event: z.string().min(1),
  time: z.string().min(1),
  attendees: z.string().optional(),
});
export type CalendarEventRow = z.infer<typeof CalendarEventRowSchema>;

export const BriefRequestSchema = z.object({
  briefId: z.string().uuid().optional(),
  userId: z.string().min(1).max(255),
  date: z.coerce.date().default(() => new Date()),
  format: z.enum(["markdown", "html", "plain"]).default("markdown"),
  includeRecommendations: z.boolean().default(true),
  recipientEmail: z.string().email().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type BriefRequest = z.infer<typeof BriefRequestSchema>;

/** What the brief is actually built from — the caller reads these from the real workbook connector; nothing in this package fetches or invents them. */
export const BriefSourceDataSchema = z.object({
  assignments: z.array(AssignmentRowSchema),
  actions: z.array(ActionRowSchema),
  calendarEvents: z.array(CalendarEventRowSchema),
});
export type BriefSourceData = z.infer<typeof BriefSourceDataSchema>;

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
  recommendations: z.array(z.object({
    title: z.string(),
    description: z.string(),
    priority: z.enum(["high", "medium", "low"]),
  })).optional(),
  generatedAt: z.coerce.date(),
  format: z.enum(["markdown", "html", "plain"]),
});

export type BriefContent = z.infer<typeof BriefContentSchema>;
