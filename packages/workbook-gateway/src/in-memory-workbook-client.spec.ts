import assert from "node:assert/strict";
import { test } from "node:test";
import { CAMPAIGNS, CONSULTING_CRM } from "./workbook-connector";
import { InMemoryWorkbookClient } from "./in-memory-workbook-client";

test("appends a row and returns a rowId", async () => {
  const client = new InMemoryWorkbookClient();
  const result = await client.appendRow({
    workbook: CONSULTING_CRM,
    worksheet: "Lead Assessments",
    values: { classification: "QUALIFIED" },
    idempotencyKey: "run-1",
  });

  assert.ok(result.rowId);
  assert.equal(client.getRows(CONSULTING_CRM).length, 1);
});

test("is idempotent by idempotencyKey", async () => {
  const client = new InMemoryWorkbookClient();
  const first = await client.appendRow({
    workbook: CONSULTING_CRM,
    worksheet: "Lead Assessments",
    values: { classification: "QUALIFIED" },
    idempotencyKey: "run-1",
  });
  const second = await client.appendRow({
    workbook: CONSULTING_CRM,
    worksheet: "Lead Assessments",
    values: { classification: "QUALIFIED" },
    idempotencyKey: "run-1",
  });

  assert.equal(first.rowId, second.rowId);
  assert.equal(client.getRows().length, 1);
});

test("readRows returns nothing for a workbook that hasn't been written or seeded", async () => {
  const client = new InMemoryWorkbookClient();
  const result = await client.readRows({ workbook: CAMPAIGNS });
  assert.deepEqual(result.rows, []);
});

test("readRows only returns rows for the requested workbook", async () => {
  const client = new InMemoryWorkbookClient();
  await client.appendRow({ workbook: CONSULTING_CRM, worksheet: "Lead Assessments", values: { a: 1 }, idempotencyKey: "k1" });
  client.seedRows(CAMPAIGNS, "Actuals", [{ campaign: "Spring", actualRevenue: 1000 }]);

  const consultingRows = await client.readRows({ workbook: CONSULTING_CRM });
  const campaignRows = await client.readRows({ workbook: CAMPAIGNS });

  assert.equal(consultingRows.rows.length, 1);
  assert.deepEqual(campaignRows.rows, [{ campaign: "Spring", actualRevenue: 1000 }]);
});

test("seedRows replaces any previously seeded rows for that workbook", async () => {
  const client = new InMemoryWorkbookClient();
  client.seedRows(CAMPAIGNS, "Actuals", [{ campaign: "Old", actualRevenue: 1 }]);
  client.seedRows(CAMPAIGNS, "Actuals", [{ campaign: "New", actualRevenue: 2 }]);

  const result = await client.readRows({ workbook: CAMPAIGNS });
  assert.deepEqual(result.rows, [{ campaign: "New", actualRevenue: 2 }]);
});
