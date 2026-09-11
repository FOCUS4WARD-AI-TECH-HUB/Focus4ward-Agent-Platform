import assert from "node:assert/strict";
import { test } from "node:test";
import {
  HostingerMailClient,
  type HostingerMailConfig,
  type ImapMailbox,
} from "./hostinger-mail-client";

const config: HostingerMailConfig = {
  host: "imap.hostinger.com",
  port: 993,
  secure: true,
  user: "contactus@focus4ward.ai",
  pass: "secret",
  mailbox: "contactus@focus4ward.ai",
};

function fakeImap(overrides: Partial<ImapMailbox> = {}): ImapMailbox {
  return {
    connect: async () => undefined,
    logout: async () => undefined,
    mailboxOpen: async () => undefined,
    search: async () => [42],
    fetchOne: async () => ({
      source: Buffer.from(
        "From: Sam Example <sam@example.com>\r\nSubject: Enterprise enquiry\r\nDate: Mon, 7 Sep 2026 10:00:00 +0000\r\n\r\nCompany: Example Holdings\r\n",
      ),
    }),
    fetchEnvelopes: async (uids) =>
      uids.map((uid) => ({ uid, messageId: `mail-${uid}`, date: new Date("2026-09-07T10:00:00Z") })),
    ...overrides,
  };
}

test("reads and parses a message by Message-ID, read-only", async () => {
  let openedReadOnly: boolean | undefined;
  const client = new HostingerMailClient(config, () =>
    fakeImap({
      mailboxOpen: async (_path, options) => {
        openedReadOnly = options?.readOnly;
      },
    }),
  );

  const message = await client.readMessage({
    mailbox: "contactus@focus4ward.ai",
    messageId: "mail-123",
  });

  assert.equal(openedReadOnly, true);
  assert.equal(message?.from, "sam@example.com");
  assert.equal(message?.subject, "Enterprise enquiry");
  assert.match(message?.text ?? "", /Example Holdings/);
  assert.equal(message?.mailbox, "contactus@focus4ward.ai");
});

test("returns undefined when no message matches", async () => {
  const client = new HostingerMailClient(config, () =>
    fakeImap({ search: async () => [] }),
  );

  const message = await client.readMessage({
    mailbox: "contactus@focus4ward.ai",
    messageId: "missing",
  });

  assert.equal(message, undefined);
});

test("rejects reading a mailbox other than the one it is scoped to", async () => {
  const client = new HostingerMailClient(config, () => fakeImap());

  await assert.rejects(
    client.readMessage({ mailbox: "other@focus4ward.ai", messageId: "x" }),
  );
});

test("always logs out, even when fetching fails", async () => {
  let loggedOut = false;
  const client = new HostingerMailClient(config, () =>
    fakeImap({
      fetchOne: async () => {
        throw new Error("boom");
      },
      logout: async () => {
        loggedOut = true;
      },
    }),
  );

  await assert.rejects(
    client.readMessage({ mailbox: "contactus@focus4ward.ai", messageId: "x" }),
  );
  assert.equal(loggedOut, true);
});

test("times out an unreachable IMAP connection instead of leaving the run blocked", async () => {
  let loggedOut = false;
  const client = new HostingerMailClient(
    { ...config, connectionTimeoutMs: 5 },
    () =>
      fakeImap({
        connect: async () => await new Promise<void>(() => undefined),
        logout: async () => {
          loggedOut = true;
        },
      }),
  );

  await assert.rejects(
    client.readMessage({ mailbox: "contactus@focus4ward.ai", messageId: "x" }),
    /IMAP connection timed out after 5ms/,
  );
  assert.equal(loggedOut, true);
});

test("lists new messages since a point in time using envelope-only fetches", async () => {
  let openedReadOnly: boolean | undefined;
  let searchedSince: unknown;
  const client = new HostingerMailClient(config, () =>
    fakeImap({
      mailboxOpen: async (_path, options) => {
        openedReadOnly = options?.readOnly;
      },
      search: async (query) => {
        searchedSince = (query as { since?: Date }).since;
        return [1, 2];
      },
      fetchEnvelopes: async (uids) =>
        uids.map((uid) => ({ uid, messageId: `mail-${uid}`, date: new Date("2026-09-07T10:00:00Z") })),
    }),
  );

  const messages = await client.listMessagesSince({
    mailbox: "contactus@focus4ward.ai",
    since: "2026-09-07T00:00:00.000Z",
  });

  assert.equal(openedReadOnly, true);
  assert.ok(searchedSince instanceof Date);
  assert.deepEqual(messages, [
    { messageId: "mail-1", receivedAt: "2026-09-07T10:00:00.000Z" },
    { messageId: "mail-2", receivedAt: "2026-09-07T10:00:00.000Z" },
  ]);
});

test("returns an empty list when nothing new matches", async () => {
  const client = new HostingerMailClient(config, () => fakeImap({ search: async () => [] }));

  const messages = await client.listMessagesSince({
    mailbox: "contactus@focus4ward.ai",
    since: "2026-09-07T00:00:00.000Z",
  });

  assert.deepEqual(messages, []);
});

test("skips envelopes missing a Message-ID or date instead of guessing", async () => {
  const client = new HostingerMailClient(config, () =>
    fakeImap({
      search: async () => [1, 2],
      fetchEnvelopes: async () => [
        { uid: 1, messageId: "mail-1", date: new Date("2026-09-07T10:00:00Z") },
        { uid: 2 },
      ],
    }),
  );

  const messages = await client.listMessagesSince({
    mailbox: "contactus@focus4ward.ai",
    since: "2026-09-07T00:00:00.000Z",
  });

  assert.equal(messages.length, 1);
  assert.equal(messages[0]?.messageId, "mail-1");
});
