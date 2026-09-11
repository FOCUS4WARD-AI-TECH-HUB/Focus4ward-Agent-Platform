import { z } from "zod";

export const RevenueCashAgentDefinition = {
  agentId: "a08-revenue-cash",
  name: "Revenue & Cash Agent",
  description:
    "Reads FIN_FORECAST, CASH_13_WEEK and CAMPAIGNS actuals and drafts the weekly financial narrative for John to validate before it circulates",
  version: "1.0.0",
  ownerName: "Finance Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["schedule.weekly_financial_report.due"],
  steps: [
    {
      stepType: "FIN_RECONCILE",
      description: "Read FIN_FORECAST, CASH_13_WEEK and CAMPAIGNS for the reporting period",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "FIN_DRAFT_NARRATIVE",
      description: "Draft the weekly narrative and variance table from confirmed figures only",
      requiresApproval: false,
      estimatedDuration: 4000,
    },
    {
      stepType: "FIN_CIRCULATE",
      description: "Circulate the draft to John for validation before it goes out",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {
    reportingCadence: "weekly",
    // Each name is a workbook @f4w/workbook-gateway's WorkbookConnector can
    // address (see packages/workbook-gateway/src/workbook-connector.ts's
    // KNOWN_WORKBOOKS).
    sources: ["FIN_FORECAST", "CASH_13_WEEK", "CAMPAIGNS"],
  },
};

/** One row of the FIN_FORECAST workbook: the approved forecast for a metric in a reporting period. */
export const ForecastRowSchema = z.object({
  metric: z.string().min(1),
  period: z.string().min(1),
  forecastValue: z.number(),
});
export type ForecastRow = z.infer<typeof ForecastRowSchema>;

/** One row of the CASH_13_WEEK workbook: cash position for a given week. */
export const CashWeekRowSchema = z.object({
  weekEnding: z.string().min(1),
  cashOnHand: z.number(),
});
export type CashWeekRow = z.infer<typeof CashWeekRowSchema>;

/** One row of the CAMPAIGNS workbook: actual revenue attributed to a campaign in a period. */
export const CampaignActualRowSchema = z.object({
  campaign: z.string().min(1),
  period: z.string().min(1),
  actualRevenue: z.number(),
});
export type CampaignActualRow = z.infer<typeof CampaignActualRowSchema>;

export const FinancialWorkbookRowsSchema = z.object({
  finForecast: z.array(ForecastRowSchema),
  cash13Week: z.array(CashWeekRowSchema),
  campaigns: z.array(CampaignActualRowSchema),
});
export type FinancialWorkbookRows = z.infer<typeof FinancialWorkbookRowsSchema>;

export const FinancialReportRequestSchema = z.object({
  reportingPeriod: z.string().min(1).max(50),
});
export type FinancialReportRequest = z.infer<typeof FinancialReportRequestSchema>;

/**
 * A figure is only ever `confirmed: true` when it was actually found in the
 * workbook rows for this reporting period — never computed from a default,
 * an assumption, or a prior period's value. `actual`/`forecast` are null
 * exactly when `confirmed` is false; nothing downstream may treat a null
 * figure as zero.
 */
export const VarianceLineSchema = z.object({
  metric: z.string(),
  actual: z.number().nullable(),
  forecast: z.number().nullable(),
  variancePercent: z.number().nullable(),
  confirmed: z.boolean(),
});
export type VarianceLine = z.infer<typeof VarianceLineSchema>;

export const FinancialNarrativeResultSchema = z.object({
  reportingPeriod: z.string(),
  variance: z.array(VarianceLineSchema),
  /** Human-readable names of every figure this report could not confirm from the workbook — John must supply these before the report is final. */
  missingFigures: z.array(z.string()),
  cashWarning: z.boolean().nullable(),
  generatedAt: z.coerce.date(),
});
export type FinancialNarrativeResult = z.infer<typeof FinancialNarrativeResultSchema>;
