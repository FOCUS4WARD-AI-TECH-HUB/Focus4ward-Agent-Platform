# ADR-0003: Run all 14 agents against a synthetic spine, not just Sprint 1's three

- Status: Accepted
- Date: 2026-08-31
- Decision owner: platform-engineering (direction given by the product owner)
- Supersedes: none
- Amends: ADR-0002 (see that ADR's "Amended by" note)

## Context

`docs/Focus4ward_Agent_Ecosystem_Tech_Implementation_Pack_v2_0.docx` section 7
defines 14 agents (A-01 through A-14) with individual owners, risk tiers,
triggers, and autonomy boundaries. Only A-01, A-12, and A-13 were tagged
"Sprint 1 (Aug 17-21)"; the repository's `agents/` directory matched that —
three packages existed, and only `a12-daily-brief` was actually wired into
the worker end-to-end.

The product owner directed that the repository implement all 14 agents now,
explicitly disregarding the document's sprint sequencing, wanting the
platform feature-complete across the full portfolio rather than staged.

`docs/architecture/specification-conformance.md` lists real mailbox
providers/identities, CRM/campaign/Zoom/finance/media provider selections,
Notion writeback rules, and auth/retention decisions as unresolved business
gates blocking real credentials and real external effects — not engineering
tasks. No CRM, Notion, Zoom, Drive, accounting, avatar-rendering, or e-sign
integration exists in this repo, and none of those providers have been
chosen. The document's own text is explicit that this does not block
"implementing the synthetic runtime spine."

## Decision

All 14 agents are implemented as real TypeScript modules
(`agents/a01-lead-intake` through `agents/a14-notion-sync`), each with an
agent definition, zod request/result schemas, and a mock-data generator at
the same maturity as the pre-existing `a12-daily-brief` (whose own
`BriefGenerator` comments already say "in production this would call actual
data sources; for now returns mock data").

Every agent is registered in `packages/db/src/seed-dev.ts` (agent
definition, version, and one primary trigger subscription) and routed by
`apps/worker/src/agent-configs.ts` through a new generic state machine,
`apps/worker/src/agent-runner.ts`'s `runAgent`, replacing the growing
per-agent `if/else` chain that previously lived in `main.ts`. Every agent
follows: `RECEIVED -> VALIDATING -> PROCESSING -> policy check -> [WAITING_FOR_APPROVAL -> APPROVED] -> EXECUTING -> VERIFYING -> COMPLETED`,
gated by `@f4w/policy-engine`'s existing built-in rules (no policy-engine
changes were needed — its four tier rules already generalize) at the risk
tier the Implementation Pack assigns each agent.

Where an agent's natural output is a message to a person (a notification, a
report, a summary), its `EXECUTING` step sends that through
`@f4w/connectors-imap-smtp`'s dev-only SMTP connector (ADR-0002), now
addressed by a shared `AGENT_NOTIFICATION_EMAIL` env var (renamed from
`DAILY_BRIEF_RECIPIENT_EMAIL`) since no per-person routing (STAFF_DIRECTORY)
exists. Where an agent's output is fundamentally a write to a system that
doesn't exist here (a CRM record, a Notion page, an avatar render, a signed
contract), `EXECUTING` performs no external call and the run completes as an
internal draft/no-effect action — the same pattern the pre-existing
`processSyntheticReadiness` path already used. No CRM, Notion, Zoom, Drive,
accounting, avatar-rendering, or e-sign client was written; doing so would
misrepresent a capability the platform doesn't have.

`docs/architecture/specification-conformance.md`'s "First vertical slice:
A-13 draft-only" row is updated to reflect that all 14 agents now run in
shadow/draft/approval-gated synthetic mode, per this explicit product
direction — this ADR is the business authorization for that document change.

## Consequences

- The gap flagged earlier (README claiming agents were "Sprint 1
  placeholders" when the code had moved past that) no longer exists for
  agent implementation status, though the underlying caveat remains true:
  none of these 14 agents perform a real external effect against a real
  business system. Only the mail-shaped ones send anything, and only to a
  local dev mail catcher.
- `apps/worker`'s routing no longer scales linearly with agent count — adding
  agent 15 means one new agent package plus one `AgentRunnerConfig` entry in
  `agent-configs.ts`, not a new bespoke state-machine function.
- The A-09 Proposal & SOW agent (Tier 4) always escalates and never reaches
  `EXECUTING` automatically in this model, matching its autonomy boundary
  ("No document may be issued or signed automatically"); resolving that
  escalation is a manual approval-service action, not something this change
  automates.
- `ai-gateway` was uncalled when this ADR was written; ADR-0004 has since
  wired it in, so every agent's copy is model-generated while the facts
  beneath it stay synthetic. Agent *routing* is still a literal `agentId`
  lookup in `agent-configs.ts` rather than a registry lookup.
- `agent-registry` is now called at the `VALIDATING` step (added after this
  ADR was first written — see "registry gate" in Verification): every run
  is checked against `AgentVersionService.getVersion` and
  `AgentRegistryService.getAgent`, and is REJECTED unless its agent version
  is `ACTIVE` and its agent definition is `active`. Retiring a version or
  deactivating an agent now stops in-flight runs, not just the creation of
  new ones.
- `ActionExecutor`'s idempotency cache is in-process and in-memory (see
  ADR-0002's consequences) for every mail-shaped agent, not just
  `a12-daily-brief`.

## Verification

- `pnpm --filter <package> typecheck`/`build` for each of the 11 new agent
  packages, individually green.
- Full `pnpm check` (`pnpm exec turbo run lint typecheck test build
  --concurrency=4` — see note below) passes across all 30 workspace
  packages with all 14 agents wired into `apps/worker`.
- This machine's `pnpm check` crashed with native access-violation/OOM
  errors under turbo's default concurrency once the workspace reached ~29-30
  packages (a different package failed each retry) — not a code defect;
  `--concurrency=4` completes cleanly with nothing else running. With
  `pnpm dev`'s servers running at the same time, `--concurrency=4` still
  intermittently crashed a different package each retry; `--concurrency=2`
  was reliable. Worth remembering if `pnpm check` intermittently fails on
  this machine again — check whether dev servers are running first.
- Later verified live, once a reachable PostgreSQL 18 instance became
  available: `pnpm --filter @f4w/db migrate` and `pnpm --filter @f4w/db
  seed:dev` both ran clean against it, seeding all 14 agents plus the
  synthetic-readiness check. `pnpm dev` brought up web/api/worker/scheduler
  successfully; the scheduler registered 8 jobs (up from 4 — see the
  "scheduler jobs" fix below).
- Submitting a real `lead.submitted` event end-to-end through `a01-lead-intake`
  (TIER_2, `sensitivity_gated`) surfaced a real bug: `SmtpMailConnector`'s
  operation whitelist only allowed `send_email`/`send_brief`, but each
  mail-shaped agent in `agent-configs.ts` uses its own business operation
  name (`notify_assignment`, `send_followup`, `send_digest`,
  `notify_reviewer`, `send_narrative`, `send_summary`, `send_drift_report`,
  `acknowledge_message`). Every one of those 8 agents would have failed at
  `EXECUTING` with "Unsupported operation" the first time they ran. Fixed by
  expanding `SUPPORTED_OPERATIONS` in
  `packages/connectors-imap-smtp/src/smtp-mail-connector.ts` to include all
  of them — this connector doesn't care about the business semantics of an
  operation name, only that it's a recognized send.
- Also found and fixed at the same time: `apps/scheduler` only had a
  built-in job for `a12-daily-brief` (`dailyBriefGeneration`); the 4 other
  schedule-triggered agents (`a03-crm-next-best-action`,
  `a08-revenue-cash`, `a11-knowledge-reconciliation`, `a14-notion-sync`)
  were seeded with `schedule.*.due` trigger subscriptions that nothing ever
  submitted. Added `pipelineDigestGeneration`, `weeklyFinancialReportGeneration`,
  `knowledgeDriftReviewGeneration`, and `notionSyncGeneration` jobs/executors
  in `apps/scheduler/src/job-registry.ts` and `main.ts`, following
  `submitDailyBriefEvent`'s exact pattern via a new
  `makeScheduledEventSubmitter` helper.
- Registry gate: `apps/worker/src/agent-runner.ts`'s `VALIDATING` step
  previously validated nothing — it was a pass-through transition, and a
  run whose agent version had been retired (or whose agent had been
  deactivated) still executed to completion. It now calls
  `@f4w/agent-registry` and transitions such runs to `REJECTED`
  (`*_AGENT_NOT_RUNNABLE`). Covered by 6 unit tests in
  `apps/worker/src/agent-runner.spec.ts` (the worker's first tests — its
  `test` script previously ran `node --test` against no compiled output and
  silently reported 0 tests; it now follows the same
  `pnpm build && node --test dist/**/*.spec.js` pattern as every other
  package). Also verified against the live database: all 15 seeded versions
  pass the gate, and an unknown version id is blocked.
- After both fixes, re-ran the `a01-lead-intake` smoke test and a full
  `event.reminder.due` -> `a02-event-followup` (TIER_3) run including
  approving the resulting approval request through
  `POST /v1/approvals/:id/approve`. Both runs progressed correctly through
  their full state machine (including, for a02, `WAITING_FOR_APPROVAL ->
  APPROVED -> EXECUTING`) and failed only at the final SMTP send with
  `ECONNREFUSED 127.0.0.1:1025` — expected, since no Mailpit container is
  running in this environment (still no Docker here). The audit trail,
  policy gate, and approval resume all behaved exactly as designed; the
  only unverified piece remaining is an actual successful send, which needs
  `pnpm db:up` (or another reachable SMTP endpoint) to observe in Mailpit at
  `http://localhost:8025`.
