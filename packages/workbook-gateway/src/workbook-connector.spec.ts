import assert from "node:assert/strict";
import { test } from "node:test";
import type { ConnectorConfig } from "@f4w/connector-sdk";
import { CAMPAIGNS, CONSULTING_CRM, INBOX_SIGNALS, WorkbookConnector } from "./workbook-connector";

const config: ConnectorConfig = { connectorId: "workbook-gateway", provider: "workbook", environment: "test", config: { workbook: CONSULTING_CRM }, credentials: {} };
test("appends a lead assessment only to CONSULTING_CRM", async () => {
  const connector = new WorkbookConnector({
    verify: async () => true,
    appendRow: async ({ workbook, values }) => { assert.equal(workbook, CONSULTING_CRM); assert.equal(values.classification, "QUALIFIED"); return { rowId: "row-1" }; },
    readRows: async () => ({ rows: [] }),
  });
  const result = await connector.executeAction({ connector: "workbook-gateway", operation: "append_lead_assessment", target: CONSULTING_CRM, parameters: { assessment: { classification: "QUALIFIED" } }, idempotencyKey: "mail-1" }, config);
  assert.equal(result.success, true);
  assert.equal(result.data?.rowId, "row-1");
});

test("rejects a workbook name outside the known set", () => {
  const connector = new WorkbookConnector({ verify: async () => true, appendRow: async () => ({ rowId: "x" }), readRows: async () => ({ rows: [] }) });
  const result = connector.validateConfig({ ...config, config: { workbook: "SOMETHING_ELSE" } });
  assert.equal(result.valid, false);
});

test("reads rows from any known workbook, not just CONSULTING_CRM", async () => {
  const campaignsConfig: ConnectorConfig = { ...config, config: { workbook: CAMPAIGNS } };
  const connector = new WorkbookConnector({
    verify: async () => true,
    appendRow: async () => ({ rowId: "x" }),
    readRows: async ({ workbook }) => {
      assert.equal(workbook, CAMPAIGNS);
      return { rows: [{ campaign: "Spring", actualRevenue: 5000 }] };
    },
  });
  const result = await connector.executeAction({ connector: "workbook-gateway", operation: "read_rows", target: CAMPAIGNS, parameters: {}, idempotencyKey: "read-1" }, campaignsConfig);
  assert.equal(result.success, true);
  assert.deepEqual(result.data?.rows, [{ campaign: "Spring", actualRevenue: 5000 }]);
});

test("append_row writes a generic row to any known workbook, e.g. INBOX_SIGNALS", async () => {
  const signalsConfig: ConnectorConfig = { ...config, config: { workbook: INBOX_SIGNALS } };
  const connector = new WorkbookConnector({
    verify: async () => true,
    appendRow: async ({ workbook, worksheet, values }) => {
      assert.equal(workbook, INBOX_SIGNALS);
      assert.equal(worksheet, "Signals");
      assert.equal(values.category, "urgent");
      return { rowId: "row-2" };
    },
    readRows: async () => ({ rows: [] }),
  });
  const result = await connector.executeAction(
    { connector: "workbook-gateway", operation: "append_row", target: INBOX_SIGNALS, parameters: { worksheet: "Signals", values: { category: "urgent" } }, idempotencyKey: "signal-1" },
    signalsConfig,
  );
  assert.equal(result.success, true);
  assert.equal(result.data?.rowId, "row-2");
});

test("rejects an unsupported operation", async () => {
  const connector = new WorkbookConnector({ verify: async () => true, appendRow: async () => ({ rowId: "x" }), readRows: async () => ({ rows: [] }) });
  const result = await connector.executeAction({ connector: "workbook-gateway", operation: "delete_row", target: CONSULTING_CRM, parameters: {}, idempotencyKey: "x" }, config);
  assert.equal(result.success, false);
});
