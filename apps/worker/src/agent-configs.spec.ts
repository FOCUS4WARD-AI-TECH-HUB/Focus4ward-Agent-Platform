import assert from "node:assert/strict";
import { test } from "node:test";
import { randomUUID } from "node:crypto";
import { ActionExecutor } from "@f4w/connector-sdk";
import { CAMPAIGNS, CASH_13_WEEK, DAILY_ACTIONS, DAILY_ASSIGNMENTS, FIN_FORECAST, InMemoryWorkbookClient, WorkbookConnector } from "@f4w/workbook-gateway";
import type { AgentRunContext } from "./agent-runner";
import { buildAgentConfigs } from "./agent-configs";

function context(): AgentRunContext {
  return {
    runId: randomUUID(),
    agentId: "test",
    riskTier: "TIER_1_OBSERVE_DRAFT",
    eventType: "schedule.daily_brief.due",
    source: "scheduler",
    sourceAccount: "ops@focus4ward.ai",
    sensitivity: "CONFIDENTIAL",
  };
}

function buildDeps() {
  const client = new InMemoryWorkbookClient();
  const workbookConnector = new WorkbookConnector(client);
  const actionExecutor = new ActionExecutor();
  const logs: { event: string; detail: Record<string, unknown> }[] = [];
  return {
    client,
    logs,
    deps: {
      workbookConnector,
      workbookConnectorEnvironment: "test",
      actionExecutor,
      log: (event: string, detail: Record<string, unknown>) => logs.push({ event, detail }),
    },
  };
}

test("a12-daily-brief reads DAILY_ASSIGNMENTS/DAILY_ACTIONS/CALENDAR_LIVE and never mentions CPU or memory", async () => {
  const { client, deps } = buildDeps();
  client.seedRows(DAILY_ASSIGNMENTS, "Assignments", [
    { assignee: "Enock", task: "Draft proposal", status: "open" },
  ]);
  client.seedRows(DAILY_ACTIONS, "Actions", [
    { action: "Call client", owner: "Enock", status: "open", priority: "high" },
  ]);

  const configs = buildAgentConfigs(deps);
  const generated = await configs["a12-daily-brief"]!.generate(context());

  assert.match(generated.body, /1 open, 0 in progress, 0 done, 0 blocked/);
  assert.match(generated.body, /Call client/);
  assert.doesNotMatch(generated.body, /CPU|memory usage|disk usage/i);
});

test("a12-daily-brief reports honestly when every workbook tab is empty", async () => {
  const { deps } = buildDeps();
  const configs = buildAgentConfigs(deps);

  const generated = await configs["a12-daily-brief"]!.generate(context());

  assert.match(generated.body, /No assignments, actions or calendar events/);
});

test("a08-revenue-cash draws real figures from FIN_FORECAST/CASH_13_WEEK/CAMPAIGNS for today's period", async () => {
  const { client, deps } = buildDeps();
  const period = new Date().toISOString().slice(0, 10);
  client.seedRows(FIN_FORECAST, "Forecast", [{ metric: "Weekly revenue", period, forecastValue: 40_000 }]);
  client.seedRows(CASH_13_WEEK, "Cash", [{ weekEnding: period, cashOnHand: 250_000 }]);
  client.seedRows(CAMPAIGNS, "Actuals", [{ campaign: "Spring", period, actualRevenue: 42_000 }]);

  const configs = buildAgentConfigs(deps);
  const generated = await configs["a08-revenue-cash"]!.generate(context());

  assert.match(generated.body, /42000\.00/);
  assert.doesNotMatch(generated.body, /NOT AVAILABLE/);
});

test("a08-revenue-cash never fabricates a number when the workbook has nothing for this period — it says so", async () => {
  const { deps } = buildDeps();
  const configs = buildAgentConfigs(deps);

  const generated = await configs["a08-revenue-cash"]!.generate(context());

  assert.match(generated.body, /NOT AVAILABLE — needs John's input/);
  assert.match(generated.subject, /figures need John's input/);
});

test("a malformed workbook row is dropped and logged, not silently treated as no data", async () => {
  const { client, deps, logs } = buildDeps();
  const period = new Date().toISOString().slice(0, 10);
  // actualRevenue as a string instead of a number fails CampaignActualRowSchema.
  client.seedRows(CAMPAIGNS, "Actuals", [{ campaign: "Spring", period, actualRevenue: "42,000" }]);

  const configs = buildAgentConfigs(deps);
  await configs["a08-revenue-cash"]!.generate(context());

  const parseFailure = logs.find((entry) => entry.event === "workflow.workbook_row_parse_failed" && entry.detail.workbook === "CAMPAIGNS");
  assert.ok(parseFailure, "expected a parse-failure log entry for CAMPAIGNS");
  assert.equal(parseFailure?.detail.dropped, 1);
});
