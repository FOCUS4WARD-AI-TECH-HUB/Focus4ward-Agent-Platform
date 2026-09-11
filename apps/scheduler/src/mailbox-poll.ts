import { randomBytes, randomUUID, createHash } from "node:crypto";
import type { EventAcceptance } from "@f4w/contracts";
import type { EventInboxService } from "@f4w/runtime";
import type { InboundMailboxConnector } from "@f4w/connectors-imap-smtp";
import type { ConnectorConfig } from "@f4w/connector-sdk";

/** Kept for backward compatibility with existing callers/tests; new pollers should pass their own mailbox explicitly. */
export const CONTACT_MAILBOX = "contactus@focus4ward.ai";
export const MAILBOX_LEAD_EVENT_TYPE = "mailbox.message.received";

export interface MailboxPollDeps {
  eventInbox: EventInboxService;
  mailboxConnector: InboundMailboxConnector;
  mailboxConnectorConfig: ConnectorConfig;
  /** The real mailbox this poller watches — must match mailboxConnectorConfig's own config.mailbox. */
  mailbox: string;
  /** The canonical event this poller submits per new message — whatever the target agent's trigger subscription expects. */
  eventType: string;
  /** How far back each poll searches; generous overlap tolerates a missed tick or restart. */
  lookbackMs: number;
  log: (event: string, detail: Record<string, unknown>) => void;
}

interface MailboxMessageSummary {
  messageId: string;
  receivedAt: string;
}

/**
 * Polls a mailbox for newly arrived messages and submits one canonical
 * event per message, so the agent subscribed to that event type actually
 * gets triggered (A-01 for contactus@/"mailbox.message.received", A-13 for
 * info@/"message.received" — see apps/worker/src/main.ts's `advanceRun`).
 * Without this, nothing in the platform ever calls those paths — the
 * connector could read a message on demand, but nothing detected that one
 * had arrived.
 *
 * The mailbox itself is never mutated: discovery goes through
 * InboundMailboxConnector's "list_new_messages" operation, which is
 * envelope-only (no body fetch, no flag change). The lookback window
 * deliberately overlaps between polls; re-submitting an already-seen
 * message is a safe no-op because EventInboxService dedupes on
 * (source, dedupe_key), and every message's Message-ID is used as both the
 * dedupe key and the source object id — the same "generate a fresh event_id
 * every call, let the dedupe key do the work" pattern main.ts already uses
 * for the schedule.*.due events.
 */
export function createMailboxPollExecutor(deps: MailboxPollDeps): () => Promise<void> {
  return async function pollMailbox(): Promise<void> {
    const since = new Date(Date.now() - deps.lookbackMs).toISOString();

    const result = await deps.mailboxConnector.executeAction(
      {
        connector: "inbound-mailbox",
        operation: "list_new_messages",
        target: deps.mailbox,
        parameters: { since },
        idempotencyKey: `poll-${Date.now()}`,
      },
      deps.mailboxConnectorConfig,
    );

    if (!result.success) {
      deps.log("scheduler.mailbox_poll.list_failed", { mailbox: deps.mailbox, error: result.error });
      return;
    }

    const messages = Array.isArray(result.data?.messages)
      ? (result.data.messages as MailboxMessageSummary[])
      : [];

    let accepted = 0;
    let duplicate = 0;
    for (const message of messages) {
      const acceptance = await submitMailboxEvent(deps.eventInbox, deps.mailbox, deps.eventType, message);
      if (acceptance.disposition === "ACCEPTED") {
        accepted += 1;
      } else {
        duplicate += 1;
      }
    }

    deps.log("scheduler.mailbox_poll.completed", {
      mailbox: deps.mailbox,
      found: messages.length,
      accepted,
      duplicate,
    });
  };
}

async function submitMailboxEvent(
  eventInbox: EventInboxService,
  mailbox: string,
  eventType: string,
  message: MailboxMessageSummary,
): Promise<EventAcceptance> {
  const payload = { messageId: message.messageId, mailbox };
  const payloadSha256 = createHash("sha256").update(JSON.stringify(payload)).digest("hex");
  // Clamped so a skewed mail-server clock can never put occurred_at after
  // received_at, which CanonicalEventSchema rejects.
  const occurredAt = new Date(
    Math.min(new Date(message.receivedAt).getTime(), Date.now()),
  ).toISOString();

  return eventInbox.accept({
    event_id: randomUUID(),
    event_type: eventType,
    occurred_at: occurredAt,
    received_at: new Date().toISOString(),
    source: "mailbox",
    source_account: mailbox,
    source_object_id: message.messageId,
    dedupe_key: message.messageId,
    schema_version: "1.0",
    payload_ref: `internal://mailbox/${encodeURIComponent(message.messageId)}`,
    payload_sha256: payloadSha256,
    sensitivity: "CONFIDENTIAL",
    signature_verified: true,
    trace_id: randomBytes(16).toString("hex"),
  });
}
