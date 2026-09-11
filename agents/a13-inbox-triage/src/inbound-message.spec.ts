import assert from "node:assert/strict";
import { test } from "node:test";
import { assessIncomingMessage } from "./inbound-message";
import type { StaffDirectoryRow } from "./inbox-triage-agent";

const staffDirectory: StaffDirectoryRow[] = [
  { handlerKey: "on_call_team", name: "Rose", email: "rose@focus4ward.ai" },
  { handlerKey: "support_team", name: "Enock", email: "enock@focus4ward.ai" },
];

test("always requires approval, regardless of category — no exceptions", async () => {
  const routine = await assessIncomingMessage(
    {
      messageId: "mail-1",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "Question about pricing",
      text: "Hi, could you tell me about your pricing plans?",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    staffDirectory,
  );
  const urgent = await assessIncomingMessage(
    {
      messageId: "mail-2",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "URGENT: system down",
      text: "This is an emergency, our system is down, please help immediately.",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    staffDirectory,
  );

  assert.equal(routine.requiresApproval, true);
  assert.equal(urgent.requiresApproval, true);
});

test("resolves the triage category's routing key against STAFF_DIRECTORY", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-3",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "URGENT: emergency",
      text: "This is an emergency, please help urgently.",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    staffDirectory,
  );

  assert.equal(assessment.triage.category, "urgent");
  assert.equal(assessment.triage.suggestedHandler, "on_call_team");
  assert.equal(assessment.handlerName, "Rose");
  assert.equal(assessment.handlerEmail, "rose@focus4ward.ai");
  assert.match(assessment.draftReply.body, /Rose/);
});

test("does not invent a handler name when STAFF_DIRECTORY has no matching row", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-4",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "URGENT: emergency",
      text: "This is an emergency, please help urgently.",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    [], // no STAFF_DIRECTORY rows seeded
  );

  assert.equal(assessment.handlerName, undefined);
  assert.doesNotMatch(assessment.draftReply.body, /undefined/);
  assert.match(assessment.draftReply.body, /categorized as/);
});

test("drafts a reply for a routine message too, not only urgent ones", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-5",
      mailbox: "info@focus4ward.ai",
      from: "customer@example.com",
      subject: "Quick question",
      text: "Just a quick question about your service, thanks!",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    staffDirectory,
  );

  assert.ok(assessment.draftReply.body.length > 0);
  assert.ok(assessment.draftReply.subject.startsWith("Re:"));
});

test("never re-derives the sender from anything but the From header", async () => {
  const assessment = await assessIncomingMessage(
    {
      messageId: "mail-6",
      mailbox: "info@focus4ward.ai",
      from: "Jane.Doe@Example.com",
      subject: "Hi",
      text: "Hello there",
      receivedAt: new Date("2026-09-07T10:00:00Z"),
    },
    staffDirectory,
  );

  assert.equal(assessment.message.sender, "jane.doe@example.com");
});
