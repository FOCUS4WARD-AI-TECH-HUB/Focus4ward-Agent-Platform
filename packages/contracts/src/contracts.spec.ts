import assert from "node:assert/strict";
import { test } from "node:test";
import { hashProtectedAction } from "./actions";
import { CanonicalEventSchema } from "./events";
import { RunListQuerySchema } from "./runs";

const validEvent = {
  event_id: "evt_01JTEST",
  event_type: "system.synthetic.received",
  occurred_at: "2026-08-20T09:00:00+03:00",
  received_at: "2026-08-20T09:00:01+03:00",
  source: "integration-test",
  source_account: "platform",
  source_object_id: "synthetic-001",
  dedupe_key: "integration-test:synthetic-001",
  schema_version: "1.0",
  payload_ref: "artifact://test/synthetic-001",
  payload_sha256: "a".repeat(64),
  sensitivity: "INTERNAL",
  signature_verified: true,
  trace_id: "b".repeat(32),
} as const;

test("canonical events reject unknown fields and invalid chronology", () => {
  assert.equal(CanonicalEventSchema.safeParse(validEvent).success, true);
  assert.equal(
    CanonicalEventSchema.safeParse({ ...validEvent, unexpected: true }).success,
    false,
  );
  assert.equal(
    CanonicalEventSchema.safeParse({
      ...validEvent,
      received_at: "2026-08-20T08:59:59+03:00",
    }).success,
    false,
  );
});

test("protected action hashes are independent of object key order", () => {
  const first = hashProtectedAction({
    connector: "mail",
    operation: "create_draft",
    target: "thread-1",
    arguments: { subject: "Hello", recipients: ["owner@example.com"] },
    source_revision: "rev-1",
    policy_version: "policy-1",
  });
  const second = hashProtectedAction({
    connector: "mail",
    operation: "create_draft",
    target: "thread-1",
    arguments: { recipients: ["owner@example.com"], subject: "Hello" },
    source_revision: "rev-1",
    policy_version: "policy-1",
  });

  assert.equal(first, second);
});

test("run list queries are bounded and reject unknown filters", () => {
  assert.deepEqual(RunListQuerySchema.parse({}), { limit: 50 });
  assert.deepEqual(RunListQuerySchema.parse({ limit: "25" }), { limit: 25 });
  assert.equal(RunListQuerySchema.safeParse({ limit: 101 }).success, false);
  assert.equal(
    RunListQuerySchema.safeParse({ owner: "unknown" }).success,
    false,
  );
});
