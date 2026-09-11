# ADR-0009: Persist and surface each run's actual generated output

- Status: Accepted
- Date: 2026-09-07
- Decision owner: platform-engineering, in response to a direct product-owner question ("why do successful runs show no output?")

## Context

The product owner, looking at the operations console (built out in this same session — Overview, Runs, Approvals, Run detail with a full trace/tabs), asked why agents showing as active or completed successfully had no visible output anywhere.

Tracing it: `apps/worker/src/agent-runner.ts`'s `executeAgentAction` computes `generated = { subject, body }` for every agent via the AI gateway, then:

- for draft-only agents (A-04, A-05, A-06, A-09): logs only `subject` to stdout (`deps.log(...)`) and discards `body` entirely — `return true` with nothing written anywhere durable;
- for mail-shaped agents: sends `generated` through `SmtpMailConnector` to a local dev mail catcher (Mailpit, ADR-0002) — visible there, never in the platform's own console, and only once approved and actually sent.

Separately, `packages/db/src/schema.ts` already had an `artifacts` table, but `grep` found it referenced nowhere outside its own definition — completely unused, and shaped as a `uri` + `sha256` pointer to external blob storage this platform has never built (the same "referenced, not stored" pattern as `eventInbox.payloadRef` and `workflowSteps.evidenceRef`). Building a blob store to make that table usable is a materially bigger project than the actual need: the generated content here is a few KB of text/HTML, not a file.

A second thing surfaced while verifying this live: for any agent gated by Tier-3 approval (the majority of mail-shaped agents), `executeAgentAction` — and therefore the draft itself — isn't even computed until the `EXECUTING` step, which only runs *after* a human approves. The approval reason a reviewer sees today ("Approval required by rule: Tier 3 Approval Required") carries no preview of what will actually be sent. That is a separate, real gap (approving blind) and is called out below as unresolved — this change does not move draft generation earlier in the state machine, which would be a bigger, more opinionated change to the shared generic runner.

## Decision

Added `runtime.run_output` (`packages/db/src/schema.ts`, migration `0003_tiresome_sphinx.sql`): `outputId`, `runId`, `kind`, `subject`, `body`, `model`, `totalTokens`, `createdAt`, indexed by `(runId, createdAt)`. Content is stored inline, not referenced by URI — consistent with how `auditEvents.detail` already stores structured content inline in this same schema, and the pragmatic choice given no blob store exists or is being built here.

Every place in the worker that computes drafted content now writes one row:

- `apps/worker/src/agent-runner.ts`'s `executeAgentAction`, for **both** mail-shaped and draft-only agents (previously only draft-only agents even reached this code path with nothing persisted; now neither shape loses its output).
- `apps/worker/src/lead-intake-runner.ts` (A-01): one row for the CONSULTING_CRM assessment content, one for the Josephine notification — both written during `PROCESSING`, before the approval request is created, specifically so a reviewer can see the actual content in the console while deciding, not just the reason string.
- `apps/worker/src/inbox-triage-runner.ts` (A-13): one row for the drafted reply, also written before the approval request, for the same reason.

`RunDetailResponseSchema` (`packages/contracts/src/runs.ts`) gained an `outputs: RunOutputSchema[]` array; `RunQueryService.get()` (`packages/runtime/src/run-query.service.ts`) fetches it alongside steps/approvals/actions/audit. The Run Detail page (`apps/web/src/app/(console)/runs/[runId]/page.tsx`) gained an "Output" tab — the default-selected one, ahead of Steps — rendering each output's subject, model/token metadata, and body.

HTML-shaped bodies render inside a fully sandboxed `<iframe sandbox="" srcDoc={...}>` (no scripts, no same-origin access, no forms/popups) rather than `dangerouslySetInnerHTML`, so a model-drafted body — the AI gateway's own house rules aside, still ultimately untrusted content — can never execute anything in the console. The `srcDoc` is wrapped in an explicit `<meta name="color-scheme" content="light">` document with inline colors, not left as a bare fragment: a sandboxed (opaque-origin) iframe with no stylesheet of its own is subject to the browser's auto-dark-mode inversion when the parent page is dark-themed, which was found live in this change — the content was correctly present in the DOM (confirmed via direct inspection) but rendered white-on-white and invisible until the explicit light-mode wrapper was added.

## Consequences

- A-01 and A-13's approval reviewers can now see the actual drafted content before deciding — not true yet for the 13 generic agents on `agent-runner.ts`'s shared state machine, where draft generation still happens only after approval for Tier-3/4 agents. Moving it earlier for all of them is a real follow-on, not done here, because it changes when the (billed) AI-gateway call happens relative to human review for every agent at once.
- `runtime.artifacts` remains defined and unused. This change did not adopt it or build the blob storage it implies; that decision is untouched.
- No output-size limit or truncation was added; `body` is unbounded `text`. A very large draft would render fully in the console today.
- Draft-only agents (A-04/A-05/A-06/A-09) now get a durable `run_output` row where they previously got none — this is a net-new database write on every run for those four agents, not just a display change.

## Verification

- `pnpm --filter @f4w/db generate` produced a clean single-table migration with no unexpected diff against the rest of the schema; applied successfully against the running dev database.
- `pnpm --filter @f4w/contracts/@f4w/db/@f4w/runtime/@f4w/worker build/typecheck` green; `apps/api`'s e2e fixture updated for the new required `outputs` field and its full suite still passes.
- Live end-to-end verification against the running dev stack: submitted a real `schedule.daily_brief.due` event, confirmed it reached `WAITING_FOR_APPROVAL` with `outputs: []` (correct — Tier-3 draft generation hasn't run yet), approved it via the API, confirmed it failed at `BRIEF_MODEL_FAILED` (expected and unrelated — no `ANTHROPIC_API_KEY`/`GROK_API_KEY`/`GEMINI_API_KEY` exists in this environment, per ADR-0004/0008's already-documented fail-closed behavior), then inserted a representative row directly to verify the read path (API response shape, then the console's new Output tab) independent of the AI-gateway dependency that couldn't be exercised here. Confirmed via direct iframe-element screenshot that the rendered preview is legible; a full-page screenshot of the same content appeared blank, which is a headless-Chromium compositing limitation for sandboxed iframes during full-page capture, not a real rendering bug.
- Not verified: the write path (`db.insert(runOutputs)` in `agent-runner.ts`/`lead-intake-runner.ts`/`inbox-triage-runner.ts`) under an actual successful model completion or a live A-01/A-13 mailbox run — no AI-provider key or real IMAP server exists in this environment. The insert calls typecheck and match the exact pattern already proven for `actionLedger` inserts elsewhere in this codebase, but a real end-to-end run through the AI gateway should be the first thing checked once a provider key is configured.
