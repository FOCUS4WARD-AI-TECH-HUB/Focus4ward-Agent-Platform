import { ImapFlow } from "imapflow";
import { simpleParser } from "mailparser";
import type {
  InboundMailboxClient,
  InboundMailboxMessage,
  InboundMailboxMessageSummary,
} from "@f4w/connectors-imap-smtp";

export interface HostingerMailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  /** Prevent an unreachable IMAP host from leaving a governed run in PROCESSING indefinitely. */
  connectionTimeoutMs?: number;
  /** The single mailbox this client is allowed to read; must match InboundMailboxConnector's config.config.mailbox. */
  mailbox: string;
}

/** The narrow slice of imapflow's ImapFlow this client depends on, so tests can inject a fake without a real IMAP server. */
export interface ImapMailbox {
  connect(): Promise<void>;
  logout(): Promise<void>;
  mailboxOpen(path: string, options?: { readOnly?: boolean }): Promise<unknown>;
  search(
    query: Record<string, unknown>,
    options?: { uid?: boolean },
  ): Promise<number[] | false>;
  fetchOne(
    range: string | number,
    fetchOptions: { source?: boolean },
    options?: { uid?: boolean },
  ): Promise<{ source?: Buffer } | false>;
  /** Envelope-only, never a body download — used purely for polling discovery. */
  fetchEnvelopes(
    uids: number[],
  ): Promise<{ uid: number; messageId?: string; date?: Date }[]>;
}

export type ImapMailboxFactory = (config: HostingerMailConfig) => ImapMailbox;

/**
 * Read-only Hostinger IMAP client for contactus@focus4ward.ai. Never issues
 * append/delete/flag-changing IMAP commands — mailboxOpen is always
 * read-only, and this class exposes no write operations at all, matching the
 * governed InboundMailboxConnector's own read-only enforcement.
 */
export class HostingerMailClient implements InboundMailboxClient {
  constructor(
    private readonly config: HostingerMailConfig,
    private readonly clientFactory: ImapMailboxFactory = defaultClientFactory,
  ) {}

  async readMessage(input: {
    mailbox: string;
    messageId: string;
  }): Promise<InboundMailboxMessage | undefined> {
    if (input.mailbox !== this.config.mailbox) {
      throw new Error(
        `HostingerMailClient is scoped to ${this.config.mailbox}, not ${input.mailbox}`,
      );
    }

    const client = this.clientFactory(this.config);
    try {
      await this.connect(client);
      await client.mailboxOpen("INBOX", { readOnly: true });
      const uids = await client.search(
        { header: { "message-id": input.messageId } },
        { uid: true },
      );
      if (!uids || uids.length === 0) {
        return undefined;
      }

      const uid = uids[uids.length - 1];
      if (uid === undefined) {
        return undefined;
      }
      const fetched = await client.fetchOne(uid, { source: true }, { uid: true });
      if (!fetched || !fetched.source) {
        return undefined;
      }

      const parsed = await simpleParser(fetched.source);
      return {
        messageId: input.messageId,
        mailbox: input.mailbox,
        from: parsed.from?.value[0]?.address ?? "",
        subject: parsed.subject ?? "",
        text: parsed.text ?? "",
        receivedAt: (parsed.date ?? new Date()).toISOString(),
      };
    } finally {
      await client.logout().catch(() => undefined);
    }
  }

  /**
   * Discovery for the mailbox poller: which messages arrived since a point
   * in time. Envelope-only (Message-ID + date) — never downloads a message
   * body, and never changes IMAP flags, matching the read-only boundary
   * readMessage() already enforces.
   */
  async listMessagesSince(input: {
    mailbox: string;
    since: string;
  }): Promise<InboundMailboxMessageSummary[]> {
    if (input.mailbox !== this.config.mailbox) {
      throw new Error(
        `HostingerMailClient is scoped to ${this.config.mailbox}, not ${input.mailbox}`,
      );
    }

    const client = this.clientFactory(this.config);
    try {
      await this.connect(client);
      await client.mailboxOpen("INBOX", { readOnly: true });
      const uids = await client.search({ since: new Date(input.since) }, { uid: true });
      if (!uids || uids.length === 0) {
        return [];
      }

      const envelopes = await client.fetchEnvelopes(uids);
      return envelopes
        .filter((envelope): envelope is { uid: number; messageId: string; date: Date } =>
          Boolean(envelope.messageId && envelope.date),
        )
        .map((envelope) => ({
          messageId: envelope.messageId,
          receivedAt: envelope.date.toISOString(),
        }));
    } finally {
      await client.logout().catch(() => undefined);
    }
  }

  async verify(): Promise<true> {
    const client = this.clientFactory(this.config);
    try {
      await this.connect(client);
      return true;
    } finally {
      await client.logout().catch(() => undefined);
    }
  }

  private async connect(client: ImapMailbox): Promise<void> {
    const timeoutMs = this.config.connectionTimeoutMs ?? 15_000;
    await withTimeout(client.connect(), timeoutMs, "IMAP connection");
  }
}

function withTimeout<T>(operation: Promise<T>, timeoutMs: number, operationName: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${operationName} timed out after ${timeoutMs}ms`));
    }, timeoutMs);
    void operation.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function defaultClientFactory(config: HostingerMailConfig): ImapMailbox {
  const client = new ImapFlow({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
    logger: false,
  });

  const adapter: ImapMailbox = {
    connect: () => client.connect(),
    logout: () => client.logout(),
    mailboxOpen: (path: string, options?: { readOnly?: boolean }) =>
      client.mailboxOpen(path, options) as unknown as Promise<unknown>,
    search: (query: Record<string, unknown>, options?: { uid?: boolean }) =>
      client.search(query, options) as unknown as Promise<number[] | false>,
    fetchOne: (range: string | number, fetchOptions: { source?: boolean }, options?: { uid?: boolean }) =>
      client.fetchOne(range, fetchOptions, options) as unknown as Promise<{ source?: Buffer } | false>,
    async fetchEnvelopes(uids: number[]) {
      const results: { uid: number; messageId?: string; date?: Date }[] = [];
      for await (const message of client.fetch(uids, { envelope: true }, { uid: true })) {
        results.push({
          uid: message.uid,
          messageId: message.envelope?.messageId,
          date: message.envelope?.date,
        });
      }
      return results;
    },
  };
  return adapter;
}
