# ADR-0002: Dev-only SMTP mail connector for a12-daily-brief

- Status: Accepted
- Date: 2026-08-30
- Decision owner: platform-engineering
- Supersedes: none
- Amended by: ADR-0003 extends this connector to all 14 agents and renames
  `DAILY_BRIEF_RECIPIENT_EMAIL` to `AGENT_NOTIFICATION_EMAIL`; the worker's
  `processDailyBrief` described below was subsequently generalized into
  `apps/worker/src/agent-runner.ts`'s shared state machine. This ADR's
  record of the original single-agent decision is left as written.

## Context

`a12-daily-brief` was the first agent gated end-to-end through the policy
engine and approval flow, but its `EXECUTING` step performed only a state
transition (`BRIEF_DELIVER`) with no connector call behind it — the run
history and code comments described it as "a real external effect" even
though nothing was sent. No connector implemented the `Connector` interface
in `packages/connector-sdk`, and `connectors-imap-smtp` was an empty
placeholder.

`docs/architecture/specification-conformance.md` lists the production
mailbox provider, identity, scopes, retention, and revoke paths as
unresolved decision gates that block real credentials and real external
effects. Those gates do not block building the connector itself against
local dev infrastructure, the same pattern already used for PostgreSQL via
`deploy/compose/docker-compose.dev.yml`.

## Decision

`packages/connectors-imap-smtp` implements `SmtpMailConnector`, an
SMTP-backed `Connector` using `nodemailer`. It supports the `send_email` and
`send_brief` operations and is configured entirely from environment
variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_FROM`, `SMTP_USER`,
`SMTP_PASS`), matching the `DATABASE_URL` fail-closed pattern: production
(`NODE_ENV=production`) requires these to be set explicitly, while local
development defaults to a `mailpit` container added to
`docker-compose.dev.yml` (SMTP on `1025`, a web UI to inspect sent mail on
`8025`).

`apps/worker`'s `processDailyBrief` now calls `@f4w/agent-a12-daily-brief`'s
`BriefGenerator`/`BriefFormatter` to produce real content and sends it
through `SmtpMailConnector` via `@f4w/connector-sdk`'s `ActionExecutor` at
the `EXECUTING` step, using the run ID as the idempotency key. A delivery
failure transitions the run to `FAILED` (`BRIEF_DELIVERY_FAILED`) instead of
throwing, since a send failure is an expected, recordable outcome.

No production mailbox provider, credentials, or recipient identity are
decided by this ADR — `DAILY_BRIEF_RECIPIENT_EMAIL` remains a placeholder
env var, and the connector cannot be pointed at a real inbox without the
gates in `specification-conformance.md` being resolved first.

## Consequences

- The runtime spine now demonstrates one real (dev-scoped) external effect,
  closing the gap between the architecture diagram and what actually runs.
- `ActionExecutor`'s idempotency cache is in-process and in-memory. A worker
  restart between a successful send and the `EXECUTING -> VERIFYING`
  transition will resend the brief on resume. This is an accepted gap for
  Stage 1; a durable idempotency store is a follow-up, not part of this ADR.
- `BriefGenerator`'s data collection and summarization remain mock/synthetic
  (see its "In production, this would..." comments); only the delivery step
  is real.
- `agent-registry` and `ai-gateway` are still not called from this path —
  the worker routes by a hardcoded `agentId` string comparison, not through
  the versioned registry, and no model call produces the brief content.

## Verification

- `packages/connectors-imap-smtp` unit tests exercise `SmtpMailConnector`
  against an injected fake transport (no network) for: missing-host config
  rejection, a successful send, an unsupported operation, and a missing
  body.
- `pnpm check` passes across all 19 workspace packages with the connector
  wired into `apps/worker`.
- Not yet verified in this change: a live send against the `mailpit`
  container (Docker was unavailable in the environment this ADR was written
  in). Run `pnpm db:up` and place a real daily-brief run through the worker
  to confirm before relying on this in a demo.
