import { z } from "zod";

export const RevenueCashAgentDefinition = {
  agentId: "a08-revenue-cash",
  name: "Revenue & Cash Agent",
  description:
    "Produces a weekly financial narrative from approved workbook formulas and actuals, highlighting cash, revenue and variance without moving money",
  version: "1.0.0",
  ownerName: "Finance Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["schedule.weekly_financial_report.due"],
  steps: [
    {
      stepType: "FIN_RECONCILE",
      description: "Reconcile approved sources for the reporting period",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "FIN_DRAFT_NARRATIVE",
      description: "Draft the weekly narrative and variance table",
      requiresApproval: false,
      estimatedDuration: 4000,
    },
    {
      stepType: "FIN_CIRCULATE",
      description: "Circulate the draft for approval",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {
    reportingCadence: "weekly",
  },
};

export const FinancialReportRequestSchema = z.object({
  reportingPeriod: z.string().min(1).max(50),
  cashOnHand: z.number(),
  weeklyRevenue: z.number(),
});

export type FinancialReportRequest = z.infer<typeof FinancialReportRequestSchema>;

export const VarianceLineSchema = z.object({
  metric: z.string(),
  actual: z.number(),
  forecast: z.number(),
  variancePercent: z.number(),
});

export type VarianceLine = z.infer<typeof VarianceLineSchema>;

export const FinancialNarrativeResultSchema = z.object({
  reportingPeriod: z.string(),
  cashOnHand: z.number(),
  weeklyRevenue: z.number(),
  variance: z.array(VarianceLineSchema),
  cashWarning: z.boolean(),
  generatedAt: z.coerce.date(),
});

export type FinancialNarrativeResult = z.infer<typeof FinancialNarrativeResultSchema>;
