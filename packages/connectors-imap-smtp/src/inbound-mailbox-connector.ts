import type {
  Connector,
  ConnectorAction,
  ConnectorConfig,
  ConnectorResult,
} from "@f4w/connector-sdk";

export interface InboundMailboxMessage {
  messageId: string;
  mailbox: string;
  from: string;
  subject: string;
  text: string;
  receivedAt: string;
}

export interface InboundMailboxMessageSummary {
  messageId: string;
  receivedAt: string;
}

/**
 * Every real inbound mailbox this connector is scoped to read. Adding a
 * mailbox for a new agent means adding one entry here — nothing about the
 * connector's read-only enforcement changes per mailbox.
 */
export const CONTACTUS_MAILBOX = "contactus@focus4ward.ai";
export const INFO_MAILBOX = "info@focus4ward.ai";
export const KNOWN_MAILBOXES = [CONTACTUS_MAILBOX, INFO_MAILBOX] as const;
export type KnownMailbox = (typeof KNOWN_MAILBOXES)[number];

/**
 * Read-only mailbox boundary. The provider adapter is injected so credentials
 * never enter agent code and a provider can use IMAP, a signed inbound-event
 * API, or an OAuth mailbox API without changing the governed workflow.
 */
export interface InboundMailboxClient {
  readMessage(input: { mailbox: string; messageId: string }): Promise<InboundMailboxMessage | undefined>;
  /** Discovery for a poller: message IDs received since a point in time, envelope only — never a body fetch. */
  listMessagesSince(input: { mailbox: string; since: string }): Promise<InboundMailboxMessageSummary[]>;
  verify(): Promise<true>;
}

export class InboundMailboxConnector implements Connector {
  constructor(private readonly client: InboundMailboxClient) {}

  getName(): string { return "inbound-mailbox"; }
  getProvider(): string { return "imap"; }

  validateConfig(config: unknown): { valid: boolean; errors: string[] } {
    const candidate = config as Partial<ConnectorConfig> | undefined;
    const mailbox = candidate?.config?.mailbox;
    const errors: string[] = [];
    if (typeof mailbox !== "string" || !(KNOWN_MAILBOXES as readonly string[]).includes(mailbox)) {
      errors.push(`config.config.mailbox must be one of ${KNOWN_MAILBOXES.join(", ")}`);
    }
    // Explicitly reject write scope: every agent using this connector may only read.
    if (candidate?.config?.readOnly !== true) errors.push("config.config.readOnly must be true");
    return { valid: errors.length === 0, errors };
  }

  async testConnection(config: ConnectorConfig): Promise<{ success: boolean; message: string }> {
    const validation = this.validateConfig(config);
    if (!validation.valid) return { success: false, message: validation.errors.join(", ") };
    try {
      await this.client.verify();
      return { success: true, message: "Inbound mailbox read access verified" };
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : String(error) };
    }
  }

  async executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult> {
    const startedAt = Date.now();
    const validation = this.validateConfig(config);
    if (!validation.valid) return fail(`Invalid connector config: ${validation.errors.join(", ")}`, startedAt);

    if (action.operation === "read_incoming_email") {
      const messageId = action.parameters.messageId;
      if (typeof messageId !== "string" || !messageId) return fail("Action parameters must include messageId", startedAt);

      try {
        const message = await this.client.readMessage({ mailbox: String(config.config.mailbox), messageId });
        if (!message) return fail("Incoming email was not found", startedAt);
        return { success: true, data: { ...message }, executionTime: Date.now() - startedAt };
      } catch (error) {
        return fail(error instanceof Error ? error.message : String(error), startedAt);
      }
    }

    if (action.operation === "list_new_messages") {
      const since = action.parameters.since;
      if (typeof since !== "string" || !since) return fail("Action parameters must include since", startedAt);

      try {
        const messages = await this.client.listMessagesSince({ mailbox: String(config.config.mailbox), since });
        return { success: true, data: { messages }, executionTime: Date.now() - startedAt };
      } catch (error) {
        return fail(error instanceof Error ? error.message : String(error), startedAt);
      }
    }

    return fail(`Unsupported operation: ${action.operation}`, startedAt);
  }

  getSupportedOperations(): string[] { return ["read_incoming_email", "list_new_messages"]; }
  getActionSchema(operation: string): object {
    if (operation === "read_incoming_email") return { type: "object", required: ["messageId"], properties: { messageId: { type: "string" } } };
    if (operation === "list_new_messages") return { type: "object", required: ["since"], properties: { since: { type: "string" } } };
    return {};
  }
  isIdempotent(): boolean { return true; }
  getRetryPolicy(): { maxAttempts: number; backoffMs: number } { return { maxAttempts: 3, backoffMs: 500 }; }
}

function fail(error: string, startedAt: number): ConnectorResult {
  return { success: false, error, executionTime: Date.now() - startedAt };
}
