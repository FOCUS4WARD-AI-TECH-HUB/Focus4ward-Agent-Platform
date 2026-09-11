import assert from "node:assert/strict";
import { test } from "node:test";
import { NarrativeGenerator } from "./narrative-generator";
import type { FinancialWorkbookRows } from "./revenue-cash-agent";

const PERIOD = "2026-09-11";

test("never fabricates a figure: an empty workbook produces zero confirmed lines and lists what's missing", async () => {
  const generator = new NarrativeGenerator();
  const rows: FinancialWorkbookRows = { finForecast: [], cash13Week: [], campaigns: [] };

  const result = await generator.generate({ reportingPeriod: PERIOD }, rows);

  assert.ok(result.variance.every((line) => line.confirmed === false));
  assert.ok(result.variance.every((line) => line.actual === null));
  assert.equal(result.cashWarning, null);
  assert.equal(result.missingFigures.length, 4);
  const email = generator.toEmail(result);
  assert.match(email.body, /NOT AVAILABLE — needs John's input/);
  assert.match(email.subject, /figures need John's input/);
});

test("confirms figures only when the workbook rows match the exact reporting period", async () => {
  const generator = new NarrativeGenerator();
  const rows: FinancialWorkbookRows = {
    finForecast: [
      { metric: "Weekly revenue", period: PERIOD, forecastValue: 40_000 },
      { metric: "Cash on hand", period: PERIOD, forecastValue: 240_000 },
    ],
    cash13Week: [{ weekEnding: PERIOD, cashOnHand: 250_000 }],
    campaigns: [
      { campaign: "Spring", period: PERIOD, actualRevenue: 30_000 },
      { campaign: "Referral", period: PERIOD, actualRevenue: 12_000 },
    ],
  };

  const result = await generator.generate({ reportingPeriod: PERIOD }, rows);

  assert.equal(result.missingFigures.length, 0);
  const revenue = result.variance.find((line) => line.metric === "Weekly revenue");
  assert.equal(revenue?.actual, 42_000);
  assert.equal(revenue?.forecast, 40_000);
  assert.equal(revenue?.confirmed, true);
  const cash = result.variance.find((line) => line.metric === "Cash on hand");
  assert.equal(cash?.actual, 250_000);
  assert.equal(result.cashWarning, false);
});

test("ignores rows from a different reporting period instead of treating them as current", async () => {
  const generator = new NarrativeGenerator();
  const rows: FinancialWorkbookRows = {
    finForecast: [{ metric: "Weekly revenue", period: "2026-09-04", forecastValue: 40_000 }],
    cash13Week: [{ weekEnding: "2026-09-04", cashOnHand: 250_000 }],
    campaigns: [{ campaign: "Spring", period: "2026-09-04", actualRevenue: 30_000 }],
  };

  const result = await generator.generate({ reportingPeriod: PERIOD }, rows);

  assert.equal(result.variance.every((line) => line.actual === null), true);
  assert.equal(result.missingFigures.length, 4);
});

test("a confirmed zero-revenue week is not treated as missing data", async () => {
  const generator = new NarrativeGenerator();
  const rows: FinancialWorkbookRows = {
    finForecast: [{ metric: "Weekly revenue", period: PERIOD, forecastValue: 10_000 }],
    cash13Week: [],
    campaigns: [{ campaign: "Spring", period: PERIOD, actualRevenue: 0 }],
  };

  const result = await generator.generate({ reportingPeriod: PERIOD }, rows);

  const revenue = result.variance.find((line) => line.metric === "Weekly revenue");
  assert.equal(revenue?.confirmed, true);
  assert.equal(revenue?.actual, 0);
  assert.equal(result.missingFigures.some((figure) => figure.includes("Weekly revenue actual")), false);
});

test("flags a cash warning only when both figures are confirmed and cash is thin", async () => {
  const generator = new NarrativeGenerator();
  const rows: FinancialWorkbookRows = {
    finForecast: [],
    cash13Week: [{ weekEnding: PERIOD, cashOnHand: 50_000 }],
    campaigns: [{ campaign: "Spring", period: PERIOD, actualRevenue: 40_000 }],
  };

  const result = await generator.generate({ reportingPeriod: PERIOD }, rows);

  assert.equal(result.cashWarning, true);
});
