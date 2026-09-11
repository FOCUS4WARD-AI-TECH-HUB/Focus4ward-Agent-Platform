# ADR-0005: Give A-01 real mailbox read and CONSULTING_CRM write connectors

- Status: Accepted
- Date: 2026-09-07
- Decision owner: platform-engineering (direction given by the product owner)
- Amends: ADR-0003, whose "no CRM ... integration exists in this repo" premise no longer holds for A-01 specifically

## Context

ADR-0003 put all 14 agents on a synthetic spine: no agent calls a real
external system, because no provider decisions (mailbox, CRM, Notion, Zoom,
...) had been made yet. That premise changed for A-01 alone. The product
owner named Lead Intake the pilot's proving agent — "the one piece of the
whole platform we've watched work live, end to end" — and specified its real
flow: an email to `contactus@focus4ward.ai` is read, validated, classified,
scored, and the assessment is written to a `CONSULTING_CRM` workbook for
John Smith to review in-platform, with enterprise-level leads routed to
Rose instead.

Before this change, `agents/a01-lead-intake/src/inbound-lead.ts`
(`assessIncomingLead`) already implemented the deterministic
extract/validate/classify/score pipeline against an `IncomingLeadEmail`, and
two connector *ports* already existed with passing unit tests:
`InboundMailboxConnector` (`@f4w/connectors-imap-smtp`, read-only,
hard-scoped to `contactus@focus4ward.ai`) and `WorkbookConnector`
(`@f4w/workbook-gateway`, scoped to `CONSULTING_CRM`). Neither had a
concrete client, and neither was wired into `apps/worker`: A-01's entry in
`agent-configs.ts` still ran the old synthetic `LeadProcessor.processLead`
path against fabricated data (`lead-${runId}@dev.local`), never touched a
real mailbox, and never wrote anywhere.

## Decision

A-01 gets its own state machine, `apps/worker/src/lead-intake-runner.ts`
(`processLeadIntake`), routed from `main.ts`'s `advanceRun` when the
triggering event is `mailbox.message.received` (a new trigger subscription
added in `seed-dev.ts`; the original `lead.submitted`/`web-form` trigger and
its generic `agent-configs.ts` handler are untouched, so the legacy
structured-JSON intake path keeps working). It follows the same governed
shape as every other agent (`RECEIVED -> VALIDATING -> PROCESSING ->
WAITING_FOR_APPROVAL -> APPROVED -> EXECUTING -> VERIFYING -> COMPLETED`,
policy-gated, action-ledger audited) but differs in what PROCESSING and
EXECUTING actually do:

- **PROCESSING** reads the message through `InboundMailboxConnector` (by
  the mailbox message ID carried in the triggering event's
  `source_object_id`), runs `assessIncomingLead`, and creates an approval
  request whose `requiredRole` is `"approver"` (John Smith) or
  `"administrator"` (Rose, for `ENTERPRISE`-classified leads) — a
  domain-specific routing decision layered on top of, not bypassing,
  `PolicyEngineService`'s own allow/deny check. It also sends an
  informational email to Josephine through the existing `SmtpMailConnector`
  — a separate, non-gating action recorded in its own `action_ledger` row.
  The approval decision itself only ever happens through the platform's
  `/v1/approvals/:id/approve` endpoint, never by reply to that email.
- **EXECUTING** (after a human decides) re-reads the same message and
  re-runs `assessIncomingLead` rather than persisting the first
  assessment, then writes it through `WorkbookConnector`. This is safe
  because both the read and the scoring are deterministic and read-only; it
  avoids adding a second, out-of-band place to store the pending
  assessment that could drift from the approval the human actually saw.

Two concrete clients were added, both dev-safe per the ADR-0002 precedent
(a real protocol where one is reasonably scoped, an injectable stand-in
where the backing system isn't chosen yet):

- `packages/connectors-hostinger-mail` (previously an empty placeholder
  package) now has `HostingerMailClient`, a real read-only IMAP client
  (`imapflow` + `mailparser`) that opens the mailbox read-only and exposes
  no write operation at all.
- `packages/workbook-gateway` gained `InMemoryWorkbookClient`, an
  idempotent in-process stand-in for `CONSULTING_CRM` — no workbook
  provider (Google Sheets, Excel Online, Airtable, ...) has been chosen
  yet (`docs/architecture/specification-conformance.md`'s unresolved
  decision gates). It implements the same `WorkbookClient` port a real
  provider will, so swapping one in later touches only `apps/worker/src/
  main.ts`'s instantiation, not `lead-intake-runner.ts`.

Both connectors are configured with the same `requiredInProduction`
dev-default/fail-closed pattern SMTP already uses
(`HOSTINGER_IMAP_HOST`/`_PORT`/`_USER`/`_PASSWORD`). No `STAFF_DIRECTORY`
exists (ADR-0003), so Josephine's notification address is
`JOSEPHINE_NOTIFICATION_EMAIL`, falling back to the same shared
`AGENT_NOTIFICATION_EMAIL` every other agent already uses in dev.

### The trigger: nothing detected new mail

The first pass at this ADR wired the *on-demand* read (given a
`mailbox.message.received` event naming a message ID, fetch and process it)
but built nothing that noticed a new email had actually arrived — no run
would ever have been created in production. Fixed by extending, not
duplicating, the same governed connector:

- `InboundMailboxConnector` gained a second operation, `list_new_messages`
  (envelope-only: Message-ID + received time, never a body fetch), governed
  by the same `validateConfig` scoping as `read_incoming_email`.
  `InboundMailboxClient.listMessagesSince` is now part of the port's
  contract; `HostingerMailClient` implements it via `imapflow`'s IMAP
  `SINCE` search plus a `FETCH ... ENVELOPE` (still `mailboxOpen(...,
  {readOnly: true})`, still no flag or content mutation of any kind).
- `apps/scheduler/src/mailbox-poll.ts` (`createMailboxPollExecutor`) is a
  new scheduled job, `mailboxPoll`, on a 2-minute interval
  (`job-registry.ts`), following the exact pattern the other four
  `schedule.*.due` jobs already use in `main.ts`
  (`makeScheduledEventSubmitter`): each tick lists messages since `now -
  MAILBOX_POLL_LOOKBACK_MS` (default 15 minutes — a deliberate ~7x overlap
  over the poll interval) and submits one canonical
  `mailbox.message.received` event per message through the same
  `EventInboxService` the webhook controller uses.
- No new persistence was added for "have I seen this message before."
  The lookback window intentionally re-discovers recently-seen messages on
  every tick; `EventInboxService.accept()` already dedupes on `(source,
  dedupe_key)`, and every message's Message-ID is used as both
  `dedupe_key` and `source_object_id`, so a repeat discovery is an
  `EventAcceptance.disposition: "DUPLICATE"` no-op rather than a second
  workflow run — the same trick `submitDailyBriefEvent` already relies on
  by minting a fresh `event_id` every call.
- `occurred_at` is clamped to `min(message's IMAP receive time, now)`
  before being handed to `EventInboxService`, since `CanonicalEventSchema`
  rejects `received_at < occurred_at` and an IMAP server's clock is not
  guaranteed to agree with this process's.

`apps/scheduler` had never had a `test` script in its `package.json` —
`pnpm --filter @f4w/scheduler test` did nothing, silently. Added one
(`pnpm build && node --test dist/**/*.spec.js`, the same script every other
package uses) so `mailbox-poll.spec.ts` actually runs.

## Consequences

- A-01 is no longer synthetic-spine-only; it is the first agent in this
  repo to read a real external system. The other 13 remain exactly as
  ADR-0003 left them.
- `CONSULTING_CRM` is still not a real business system — `
  InMemoryWorkbookClient` loses its rows on worker restart. This is an
  intentional, labelled placeholder, not a claim of CRM integration; do not
  treat data written to it as durable.
- Two packages needed `"types": ["node"]` added to their tsconfig before
  their test suites could even compile (`packages/workbook-gateway`,
  `agents/a01-lead-intake`) — the same latent default-`@types`-discovery
  gap ADR-0004 hit and fixed the same way in `ai-gateway` and
  `policy-engine`. Worth checking for on any new/quiet package in this repo.
- Prompt-injection / trust boundary: `assessIncomingLead`'s extraction is
  deterministic regex-based parsing, not a model call, so inbound email
  content never reaches a prompt. This sidesteps the exact risk ADR-0004
  flagged as unresolved for future real connectors.
- A missed or delayed poll tick (scheduler restart, IMAP outage) is
  self-healing as long as it recovers within the lookback window; an outage
  longer than `MAILBOX_POLL_LOOKBACK_MS` silently loses whatever arrived
  outside the window, since there is no persisted cursor. Widening the
  lookback is a config change, not a code change, if 15 minutes proves too
  short for a real deployment's restart/outage patterns.
- `apps/scheduler` now performs a real external read (IMAP) for the first
  time; previously every job only wrote synthetic `schedule.*.due` events.

## Verification

- New unit tests: 7 in `packages/connectors-hostinger-mail/src/
  hostinger-mail-client.spec.ts` (read-only mailboxOpen, Message-ID search,
  mailbox-scope rejection, logout-on-error, envelope-only listing, empty
  results, malformed-envelope skipping), 3 in `packages/connectors-imap-smtp/
  src/inbound-mailbox-connector.spec.ts` (the new `list_new_messages`
  operation plus the two pre-existing cases), 2 in `packages/workbook-gateway/
  src/in-memory-workbook-client.spec.ts` (append + idempotency), 6 in
  `apps/worker/src/lead-intake-runner.spec.ts` (enterprise routes to
  `administrator`/Rose, non-enterprise to `approver`/John Smith, action
  shapes, determinism, CRM row serialization), 4 in `apps/scheduler/src/
  mailbox-poll.spec.ts` (one event per message, no-op when nothing new,
  occurred_at clamping, graceful handling of a listing failure).
- `pnpm exec turbo run lint typecheck test build` green across
  `connectors-hostinger-mail`, `workbook-gateway`, `agent-a01-lead-intake`,
  `worker`, `scheduler`, `db`, `connectors-imap-smtp`, and their full
  dependency graph (79/79 tasks, whole workspace except `apps/web`, which
  fails to even `pnpm install` on this machine's Node version —
  unrelated to this change).
- Not verified: an actual IMAP connection, IMAP `SINCE`/envelope search
  against a real mailbox, or a real `CONSULTING_CRM` provider.
  `HostingerMailClient` and `InMemoryWorkbookClient` are exercised only
  through injected fakes/in-memory state; nothing in this change has been
  run against a live Hostinger mailbox. Before relying on this in
  production: confirm real `HOSTINGER_IMAP_*` credentials work with one
  manual `verify()` + `listMessagesSince()` call, and confirm the 2-minute
  poll interval and 15-minute lookback are sane for the real deployment's
  restart cadence.
