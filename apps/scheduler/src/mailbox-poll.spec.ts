import assert from "node:assert/strict";
import { test } from "node:test";
import type { EventAcceptance, CanonicalEvent } from "@f4w/contracts";
import type { EventInboxService } from "@f4w/runtime";
import { InboundMailboxConnector, type InboundMailboxClient } from "@f4w/connectors-imap-smtp";
import type { ConnectorConfig } from "@f4w/connector-sdk";
import { CONTACT_MAILBOX, MAILBOX_LEAD_EVENT_TYPE, createMailboxPollExecutor } from "./mailbox-poll";

const mailboxConnectorConfig: ConnectorConfig = {
  connectorId: "hostinger-inbound-mailbox",
  provider: "imap",
  environment: "test",
  config: { mailbox: CONTACT_MAILBOX, readOnly: true },
  credentials: {},
};

function fakeMailboxClient(
  messages: { messageId: string; receivedAt: string }[],
): InboundMailboxClient {
  return {
    verify: async () => true,
    readMessage: async () => undefined,
    listMessagesSince: async () => messages,
  };
}

function fakeEventInbox(
  onAccept: (event: CanonicalEvent) => EventAcceptance,
): EventInboxService {
  return {
    accept: async (event: CanonicalEvent) => onAccept(event),
  } as unknown as EventInboxService;
}

test("submits one canonical event per discovered message", async () => {
  const accepted: CanonicalEvent[] = [];
  const eventInbox = fakeEventInbox((event) => {
    accepted.push(event);
    return { event_id: event.event_id, disposition: "ACCEPTED", run_ids: ["run-1"] };
  });
  const mailboxConnector = new InboundMailboxConnector(
    fakeMailboxClient([
      { messageId: "<mail-1@example.com>", receivedAt: "2026-09-07T09:58:00.000Z" },
      { messageId: "<mail-2@example.com>", receivedAt: "2026-09-07T09:59:00.000Z" },
    ]),
  );
  const logs: { event: string; detail: Record<string, unknown> }[] = [];

  const poll = createMailboxPollExecutor({
    eventInbox,
    mailboxConnector,
    mailboxConnectorConfig,
    mailbox: CONTACT_MAILBOX,
    eventType: MAILBOX_LEAD_EVENT_TYPE,
    lookbackMs: 15 * 60 * 1000,
    log: (event, detail) => logs.push({ event, detail }),
  });

  await poll();

  assert.equal(accepted.length, 2);
  assert.equal(accepted[0]?.event_type, MAILBOX_LEAD_EVENT_TYPE);
  assert.equal(accepted[0]?.source, "mailbox");
  assert.equal(accepted[0]?.source_account, CONTACT_MAILBOX);
  assert.equal(accepted[0]?.source_object_id, "<mail-1@example.com>");
  assert.equal(accepted[0]?.dedupe_key, "<mail-1@example.com>");
  assert.equal(accepted[0]?.signature_verified, true);
  assert.equal(logs.at(-1)?.detail.found, 2);
  assert.equal(logs.at(-1)?.detail.accepted, 2);
});

test("submits a different mailbox/event type combo correctly, e.g. info@ for A-13", async () => {
  const accepted: CanonicalEvent[] = [];
  const eventInbox = fakeEventInbox((event) => {
    accepted.push(event);
    return { event_id: event.event_id, disposition: "ACCEPTED", run_ids: ["run-2"] };
  });
  const mailboxConnector = new InboundMailboxConnector(
    fakeMailboxClient([{ messageId: "<support-1@example.com>", receivedAt: "2026-09-07T09:58:00.000Z" }]),
  );

  const poll = createMailboxPollExecutor({
    eventInbox,
    mailboxConnector,
    mailboxConnectorConfig: { ...mailboxConnectorConfig, config: { mailbox: "info@focus4ward.ai", readOnly: true } },
    mailbox: "info@focus4ward.ai",
    eventType: "message.received",
    lookbackMs: 15 * 60 * 1000,
    log: () => undefined,
  });

  await poll();

  assert.equal(accepted.length, 1);
  assert.equal(accepted[0]?.event_type, "message.received");
  assert.equal(accepted[0]?.source_account, "info@focus4ward.ai");
});

test("does nothing when no new messages are found", async () => {
  let acceptCalled = false;
  const eventInbox = fakeEventInbox(() => {
    acceptCalled = true;
    return { event_id: "unused", disposition: "ACCEPTED", run_ids: [] };
  });
  const mailboxConnector = new InboundMailboxConnector(fakeMailboxClient([]));
  const logs: { event: string; detail: Record<string, unknown> }[] = [];

  const poll = createMailboxPollExecutor({
    eventInbox,
    mailboxConnector,
    mailboxConnectorConfig,
    mailbox: CONTACT_MAILBOX,
    eventType: MAILBOX_LEAD_EVENT_TYPE,
    lookbackMs: 15 * 60 * 1000,
    log: (event, detail) => logs.push({ event, detail }),
  });

  await poll();

  assert.equal(acceptCalled, false);
  assert.equal(logs.at(-1)?.detail.found, 0);
});

test("clamps occurred_at so a skewed mail-server clock never precedes received_at", async () => {
  const accepted: CanonicalEvent[] = [];
  const eventInbox = fakeEventInbox((event) => {
    accepted.push(event);
    return { event_id: event.event_id, disposition: "ACCEPTED", run_ids: [] };
  });
  const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const mailboxConnector = new InboundMailboxConnector(
    fakeMailboxClient([{ messageId: "<skewed@example.com>", receivedAt: future }]),
  );

  const poll = createMailboxPollExecutor({
    eventInbox,
    mailboxConnector,
    mailboxConnectorConfig,
    mailbox: CONTACT_MAILBOX,
    eventType: MAILBOX_LEAD_EVENT_TYPE,
    lookbackMs: 15 * 60 * 1000,
    log: () => undefined,
  });

  await poll();

  const event = accepted[0];
  assert.ok(event);
  assert.ok(Date.parse(event.received_at) >= Date.parse(event.occurred_at));
});

test("logs and returns without throwing when listing fails", async () => {
  const eventInbox = fakeEventInbox(() => {
    throw new Error("should not be called");
  });
  const mailboxConnector = new InboundMailboxConnector({
    verify: async () => true,
    readMessage: async () => undefined,
    listMessagesSince: async () => {
      throw new Error("IMAP connection refused");
    },
  });
  const logs: { event: string; detail: Record<string, unknown> }[] = [];

  const poll = createMailboxPollExecutor({
    eventInbox,
    mailboxConnector,
    mailboxConnectorConfig,
    mailbox: CONTACT_MAILBOX,
    eventType: MAILBOX_LEAD_EVENT_TYPE,
    lookbackMs: 15 * 60 * 1000,
    log: (event, detail) => logs.push({ event, detail }),
  });

  await poll();

  assert.equal(logs.at(-1)?.event, "scheduler.mailbox_poll.list_failed");
});
