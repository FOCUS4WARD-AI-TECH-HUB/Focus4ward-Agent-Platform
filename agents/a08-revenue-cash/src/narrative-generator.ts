import {
  FinancialNarrativeResult,
  FinancialReportRequest,
  VarianceLine,
} from "./revenue-cash-agent";

/**
 * Drafts the weekly financial narrative. Never initiates a payment, changes
 * bank data or approves spend — this only calculates and drafts, per the
 * agent's autonomy boundary. In production this would reconcile
 * FIN_FORECAST/CASH_13_WEEK/CAMPAIGNS actuals against approved exports; for
 * now it returns mock data, matching the maturity of the other agents in
 * this repo.
 */
export class NarrativeGenerator {
  async generate(request: FinancialReportRequest): Promise<FinancialNarrativeResult> {
    const variance: VarianceLine[] = [
      this.varianceLine("Weekly revenue", request.weeklyRevenue, request.weeklyRevenue * 0.95),
      this.varianceLine("Cash on hand", request.cashOnHand, request.cashOnHand * 1.05),
    ];

    return {
      reportingPeriod: request.reportingPeriod,
      cashOnHand: request.cashOnHand,
      weeklyRevenue: request.weeklyRevenue,
      variance,
      cashWarning: request.cashOnHand < request.weeklyRevenue * 4,
      generatedAt: new Date(),
    };
  }

  private varianceLine(metric: string, actual: number, forecast: number): VarianceLine {
    const variancePercent = forecast === 0 ? 0 : ((actual - forecast) / forecast) * 100;
    return { metric, actual, forecast, variancePercent };
  }

  toEmail(result: FinancialNarrativeResult): { subject: string; body: string } {
    const subject = `Weekly financial narrative — ${result.reportingPeriod}${result.cashWarning ? " (cash warning)" : ""}`;
    const rows = result.variance
      .map(
        (line) =>
          `<li><strong>${line.metric}:</strong> ${line.actual.toFixed(2)} vs forecast ${line.forecast.toFixed(2)} (${line.variancePercent.toFixed(1)}%)</li>`,
      )
      .join("");
    const warning = result.cashWarning
      ? "<p><strong>Cash warning:</strong> cash on hand is below the 4-week revenue runway.</p>"
      : "";
    const body = `<h1>Financial narrative — ${result.reportingPeriod}</h1>${warning}<ul>${rows}</ul>`;
    return { subject, body };
  }
}
