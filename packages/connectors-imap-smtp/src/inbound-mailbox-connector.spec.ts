import assert from "node:assert/strict";
import { test } from "node:test";
import type { ConnectorConfig } from "@f4w/connector-sdk";
import { InboundMailboxConnector } from "./inbound-mailbox-connector";

const config: ConnectorConfig = { connectorId: "inbound-mailbox", provider: "imap", environment: "test", config: { mailbox: "contactus@focus4ward.ai", readOnly: true }, credentials: {} };

test("reads a known mailbox (contactus@)", async () => {
  const connector = new InboundMailboxConnector({
    verify: async () => true,
    readMessage: async ({ messageId }) => ({ messageId, mailbox: "contactus@focus4ward.ai", from: "lead@example.com", subject: "Hi", text: "Company: Acme", receivedAt: "2026-09-07T00:00:00.000Z" }),
    listMessagesSince: async () => [],
  });
  const result = await connector.executeAction({ connector: "inbound-mailbox", operation: "read_incoming_email", target: "contactus@focus4ward.ai", parameters: { messageId: "123" }, idempotencyKey: "123" }, config);
  assert.equal(result.success, true);
  assert.equal(result.data?.messageId, "123");
});

test("also reads the other known mailbox (info@)", async () => {
  const infoConfig: ConnectorConfig = { ...config, config: { mailbox: "info@focus4ward.ai", readOnly: true } };
  const connector = new InboundMailboxConnector({
    verify: async () => true,
    readMessage: async ({ messageId }) => ({ messageId, mailbox: "info@focus4ward.ai", from: "customer@example.com", subject: "Help", text: "Can you help?", receivedAt: "2026-09-07T00:00:00.000Z" }),
    listMessagesSince: async () => [],
  });
  const result = await connector.executeAction({ connector: "inbound-mailbox", operation: "read_incoming_email", target: "info@focus4ward.ai", parameters: { messageId: "456" }, idempotencyKey: "456" }, infoConfig);
  assert.equal(result.success, true);
  assert.equal(result.data?.mailbox, "info@focus4ward.ai");
});

test("rejects a mailbox outside the known set, and rejects write scope", () => {
  const connector = new InboundMailboxConnector({ verify: async () => true, readMessage: async () => undefined, listMessagesSince: async () => [] });
  const unknownMailbox = connector.validateConfig({ ...config, config: { mailbox: "other@focus4ward.ai", readOnly: true } });
  assert.equal(unknownMailbox.valid, false);
  const writable = connector.validateConfig({ ...config, config: { mailbox: "contactus@focus4ward.ai", readOnly: false } });
  assert.equal(writable.valid, false);
});

test("lists new messages since a point in time for the poller", async () => {
  const connector = new InboundMailboxConnector({
    verify: async () => true,
    readMessage: async () => undefined,
    listMessagesSince: async ({ since }) => [{ messageId: "mail-1", receivedAt: since }],
  });
  const result = await connector.executeAction(
    { connector: "inbound-mailbox", operation: "list_new_messages", target: "contactus@focus4ward.ai", parameters: { since: "2026-09-07T00:00:00.000Z" }, idempotencyKey: "poll-1" },
    config,
  );
  assert.equal(result.success, true);
  assert.deepEqual(result.data?.messages, [{ messageId: "mail-1", receivedAt: "2026-09-07T00:00:00.000Z" }]);
});
