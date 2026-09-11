import assert from "node:assert/strict";
import { test } from "node:test";
import { assessIncomingMessage } from "@f4w/agent-a13-inbox-triage";
import { mailboxReadAction, replyAction, type TriageRunContext } from "./inbox-triage-runner";

const context: TriageRunContext = {
  runId: "11111111-1111-1111-1111-111111111111",
  state: "PROCESSING",
  agentVersionId: "22222222-2222-2222-2222-222222222222",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  eventType: "message.received",
  sourceAccount: "info@focus4ward.ai",
  sourceObjectId: "mail-123",
  sensitivity: "CONFIDENTIAL",
};

test("the mailbox read action never targets anything but info@", () => {
  const action = mailboxReadAction(context);
  assert.equal(action.connector, "inbound-mailbox");
  assert.equal(action.operation, "read_incoming_email");
  assert.equal(action.target, "info@focus4ward.ai");
});

test("the reply action targets the original sender, not a fixed internal address", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-123",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "Question",
      text: "Can you help me?",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    [],
  );

  const action = replyAction(context, assessment);
  assert.equal(action.connector, "mail");
  assert.equal(action.operation, "acknowledge_message");
  assert.equal(action.target, "customer@example.com");
});

test("the reply action is deterministic across repeat calls with the same assessment", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-123",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "Question",
      text: "Can you help me?",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    [],
  );

  const first = replyAction(context, assessment);
  const second = replyAction(context, assessment);
  assert.deepEqual(first, second);
});
