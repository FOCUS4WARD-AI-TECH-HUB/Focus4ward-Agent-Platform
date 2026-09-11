import {
  FinancialNarrativeResult,
  FinancialReportRequest,
  FinancialWorkbookRows,
  VarianceLine,
} from "./revenue-cash-agent";

/**
 * Drafts the weekly financial narrative strictly from FIN_FORECAST,
 * CASH_13_WEEK and CAMPAIGNS rows the caller already read through the real
 * WorkbookConnector (see apps/worker/src/agent-configs.ts). Never initiates
 * a payment, changes bank data or approves spend — this only calculates and
 * drafts, per the agent's autonomy boundary.
 *
 * The rule this class exists to enforce: a figure is either found in the
 * workbook for the exact reporting period, or it is reported as missing —
 * never estimated, defaulted to the prior period, or rounded from a related
 * number. John validates every figure before this circulates; a plausible
 * guess standing in for a real one would defeat that review, not help it.
 */
export class NarrativeGenerator {
  async generate(request: FinancialReportRequest, rows: FinancialWorkbookRows): Promise<FinancialNarrativeResult> {
    const revenue = this.revenueLine(request.reportingPeriod, rows);
    const cash = this.cashLine(request.reportingPeriod, rows);

    const missingFigures: string[] = [];
    if (revenue.actual === null) missingFigures.push(`Weekly revenue actual for ${request.reportingPeriod} (no matching CAMPAIGNS rows)`);
    if (revenue.forecast === null) missingFigures.push(`Weekly revenue forecast for ${request.reportingPeriod} (no matching FIN_FORECAST row)`);
    if (cash.actual === null) missingFigures.push(`Cash on hand for ${request.reportingPeriod} (no matching CASH_13_WEEK row)`);
    if (cash.forecast === null) missingFigures.push(`Cash on hand forecast for ${request.reportingPeriod} (no matching FIN_FORECAST row)`);

    const cashWarning =
      cash.actual !== null && revenue.actual !== null ? cash.actual < revenue.actual * 4 : null;

    return {
      reportingPeriod: request.reportingPeriod,
      variance: [revenue, cash],
      missingFigures,
      cashWarning,
      generatedAt: new Date(),
    };
  }

  private revenueLine(period: string, rows: FinancialWorkbookRows): VarianceLine {
    const campaignRows = rows.campaigns.filter((row) => row.period === period);
    const actual = campaignRows.length > 0 ? campaignRows.reduce((sum, row) => sum + row.actualRevenue, 0) : null;
    const forecast = this.forecastValue("Weekly revenue", period, rows) ?? this.forecastValue("weekly revenue", period, rows);
    return this.varianceLine("Weekly revenue", actual, forecast);
  }

  private cashLine(period: string, rows: FinancialWorkbookRows): VarianceLine {
    const cashRow = rows.cash13Week.find((row) => row.weekEnding === period);
    const actual = cashRow ? cashRow.cashOnHand : null;
    const forecast = this.forecastValue("Cash on hand", period, rows) ?? this.forecastValue("cash on hand", period, rows);
    return this.varianceLine("Cash on hand", actual, forecast);
  }

  private forecastValue(metric: string, period: string, rows: FinancialWorkbookRows): number | null {
    const row = rows.finForecast.find(
      (candidate) => candidate.metric.toLowerCase() === metric.toLowerCase() && candidate.period === period,
    );
    return row ? row.forecastValue : null;
  }

  private varianceLine(metric: string, actual: number | null, forecast: number | null): VarianceLine {
    const variancePercent =
      actual !== null && forecast !== null && forecast !== 0 ? ((actual - forecast) / forecast) * 100 : null;
    return { metric, actual, forecast, variancePercent, confirmed: actual !== null };
  }

  toEmail(result: FinancialNarrativeResult): { subject: string; body: string } {
    const subject = `Weekly financial narrative — ${result.reportingPeriod}${result.cashWarning ? " (cash warning)" : ""}${result.missingFigures.length > 0 ? " — figures need John's input" : ""}`;
    const rows = result.variance
      .map((line) => {
        if (!line.confirmed) {
          return `<li><strong>${line.metric}:</strong> NOT AVAILABLE — needs John's input</li>`;
        }
        const forecastText = line.forecast === null ? "no forecast on file" : line.forecast.toFixed(2);
        const varianceText = line.variancePercent === null ? "" : ` (${line.variancePercent.toFixed(1)}%)`;
        return `<li><strong>${line.metric}:</strong> ${line.actual!.toFixed(2)} vs forecast ${forecastText}${varianceText}</li>`;
      })
      .join("");
    const warning =
      result.cashWarning === true
        ? "<p><strong>Cash warning:</strong> cash on hand is below the 4-week revenue runway.</p>"
        : result.cashWarning === null
          ? "<p><strong>Cash warning:</strong> could not be evaluated — cash on hand or weekly revenue is unconfirmed.</p>"
          : "";
    const missing =
      result.missingFigures.length > 0
        ? `<p><strong>Needs John's input before this circulates:</strong></p><ul>${result.missingFigures.map((figure) => `<li>${figure}</li>`).join("")}</ul>`
        : "";
    const body = `<h1>Financial narrative — ${result.reportingPeriod}</h1>${warning}${missing}<ul>${rows}</ul>`;
    return { subject, body };
  }
}
