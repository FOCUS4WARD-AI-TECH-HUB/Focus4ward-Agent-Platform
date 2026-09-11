import assert from "node:assert/strict";
import { test } from "node:test";
import type { ConnectorConfig } from "@f4w/connector-sdk";
import { SmtpMailConnector } from "./smtp-mail-connector";

const config: ConnectorConfig = {
  connectorId: "smtp-mail",
  provider: "smtp",
  environment: "test",
  config: { host: "127.0.0.1", port: 1025, from: "brief@dev.local" },
  credentials: {},
};

test("rejects config missing a host", () => {
  const connector = new SmtpMailConnector();
  const result = connector.validateConfig({
    ...config,
    config: { port: 1025, from: "brief@dev.local" },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("host")));
});

test("sends mail through the injected transport", async () => {
  const sent: Array<{ from: string; to: string; subject: string }> = [];
  const connector = new SmtpMailConnector(() => ({
    sendMail: async (message) => {
      sent.push(message);
      return { messageId: "abc123", accepted: [message.to], rejected: [] };
    },
    verify: async () => true,
  }));

  const result = await connector.executeAction(
    {
      connector: "mail",
      operation: "send_brief",
      target: "ops@dev.local",
      parameters: {
        to: "ops@dev.local",
        subject: "Daily brief",
        html: "<p>hi</p>",
      },
      idempotencyKey: "run-1",
    },
    config,
  );

  assert.equal(result.success, true);
  assert.equal(result.data?.messageId, "abc123");
  assert.equal(sent.length, 1);
  assert.equal(sent[0]?.to, "ops@dev.local");
});

test("rejects an unsupported operation", async () => {
  const connector = new SmtpMailConnector(() => ({
    sendMail: async () => {
      throw new Error("must not be called");
    },
    verify: async () => true,
  }));

  const result = await connector.executeAction(
    {
      connector: "mail",
      operation: "delete_mailbox",
      target: "ops@dev.local",
      parameters: {},
      idempotencyKey: "run-1",
    },
    config,
  );

  assert.equal(result.success, false);
  assert.match(result.error ?? "", /Unsupported operation/);
});

test("fails when neither html nor text body is present", async () => {
  const connector = new SmtpMailConnector(() => ({
    sendMail: async () => {
      throw new Error("must not be called");
    },
    verify: async () => true,
  }));

  const result = await connector.executeAction(
    {
      connector: "mail",
      operation: "send_brief",
      target: "ops@dev.local",
      parameters: { to: "ops@dev.local", subject: "Daily brief" },
      idempotencyKey: "run-1",
    },
    config,
  );

  assert.equal(result.success, false);
  assert.match(result.error ?? "", /html or text body/);
});
