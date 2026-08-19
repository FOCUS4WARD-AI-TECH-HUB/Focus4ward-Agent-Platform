# Focus4ward Agent Ecosystem

Internal operational control plane for Focus4ward AI Enterprises — one shared
runtime governing 14 named agents (A-01 through A-14) across revenue,
marketing, Academy, consulting, finance, operations, systems and governance.

> Source of truth for requirements and architecture: SRS v1.0, Technical
> Design Document v1.0, Tech Implementation Pack v2.0, and the Agent
> Ecosystem Workflow Specifications v1.0 (Doc 26). This README summarizes;
> those documents govern.

## Status

**Skeleton stage, database layer complete.** The monorepo structure,
workspace tooling, and the Next.js console scaffold exist and run.
`packages/db` now has a working Prisma 7 setup migrated against a local
Postgres 17 container — all 5 schemas (`auth`, `connectors`, `mail`, `ops`,
`runtime`) exist with tables matching the TDD, and a `PrismaClient` export
(via `@prisma/adapter-pg`, required in Prisma 7) is confirmed working.
No API, worker, scheduler, agent logic, or connector code has been
implemented yet, and the database has not yet been queried from
`apps/api` end to end.

- Build owners: Jonah (front end / operations console), Levy (back end /
  runtime, connectors, database)
- Sprint 1 scope (Aug 17–21): A-01 Lead Intake & Routing, A-12 Daily Brief,
  A-13 Inbox Triage — shadow/draft/approval-gated modes only

### Database layer detail

- Schema source of truth: `packages/db/prisma/schema.prisma` — folder
  structure follows a deliberate split: `packages/db` is the importable
  pnpm workspace package (`@f4w/db`); the top-level `db/` folder remains
  reserved for migrations/seed/policies artifacts per the original layout,
  not yet populated.
- Prisma version 7.9.1 — note the v7 breaking changes already resolved
  here: connection URL moved from `schema.prisma` into `prisma.config.ts`;
  generator uses `provider = "prisma-client"` with an explicit
  `output = "../generated/prisma"` path (v7 no longer generates into
  `node_modules` by default); `PrismaClient` requires a driver adapter
  (`@prisma/adapter-pg`) — the built-in engine was removed in v7.
- Local dev Postgres currently runs as a manually-created Docker container
  (`f4w-postgres-dev`), not yet defined in `deploy/compose/` — that folder
  is still empty. Anyone cloning the repo fresh cannot yet reproduce this
  database without that compose file.
- **Not yet done:** `apps/api` is an empty scaffold (`.gitkeep` only, no
  NestJS project). The Prisma client has not been imported or queried from
  outside `packages/db`, so the full chain (API → `@f4w/db` → Postgres) is
  unproven.

## Architecture at a glance

One control plane, not fourteen scripts. Every accepted event is persisted
before processing, assigned a Run ID, routed through a versioned agent
definition, policy-checked, and — where it touches money, contracts, or
external messages — held at a human checkpoint before anything executes.
Nothing sends externally without an authorized, action-hash-bound approval.

Trigger (webhook/schedule/manual)
 → Event Inbox (durable, deduped)
 → Agent Registry (versioned definition)
 → Context Service (minimum-necessary sources)
 → AI Gateway (OpenAI Responses API / Agents SDK)
 → Policy Engine
 → Human Checkpoint (approve/edit/reject/escalate)
 → Action Executor (idempotent, verified)
 → Audit / Outbox

## Tech stack

| Layer | Choice | Note |
|---|---|---|
| Language | TypeScript, Node.js LTS | |
| Monorepo | pnpm workspaces | `apps/*`, `packages/*`, `agents/*` |
| Frontend | Next.js + React | Operations/approval console only — no direct DB/provider access |
| Backend | NestJS | API + webhook gateway |
| Database | PostgreSQL 17 | Runtime control plane; business data of record stays in Workbook/Drive/CRM |
| ORM | **Prisma** | Approved substitution for the doc's default (Drizzle) — confirmed by Sammy (CTO). See `docs/adrs/` |
| Jobs / durability | pg-boss + explicit persisted state machine | `WorkflowEngine` interface keeps orchestration swappable |
| AI | OpenAI Responses API + Agents SDK (TypeScript) | Centralized AI Gateway; models never receive raw secrets |
| Email | Hostinger Mail API (preferred) / IMAP+SMTP fallback | Behind one `MailProvider` interface |
| Reverse proxy | **Nginx** | Approved substitution for the doc's default (Traefik) — confirmed by Sammy. See `docs/adrs/` |
| Hosting | Hostinger VPS, Docker Compose | DEV / STAGING / PRODUCTION isolated environments |
| CI/CD | GitHub Actions | Image build, scan, protected environment promotion |
| Observability | Pino + OpenTelemetry | Structured logs, traces, metrics, correlated by Run ID |
| Future orchestration | Temporal Cloud | Migration target, not a Stage 1 dependency |

**Two intentional deviations from the Tech Implementation Pack §14.2
approved-stack table (Prisma instead of Drizzle, Nginx instead of Traefik)
are CTO-approved but not yet written up as ADRs.** Until
`docs/adrs/` contains those records, treat this table — not the original
PDF/DOCX — as the current source of truth for ORM and proxy choice.

## Repository layout

```text
apps/
 web/         Next.js operations/approval console
 api/         NestJS API + provider webhooks
 worker/      Agent runs, connector activities, AI calls
 scheduler/   Recurring jobs, reconciliation, approval reminders
packages/
 db/                         Prisma schema, client, migrations (workspace package @f4w/db)
 contracts/                  Zod / JSON Schema / OpenAPI contracts
 runtime/                    WorkflowEngine, state machine, inbox/outbox
 agent-registry/             Agent definitions, versions, loaders
 ai-gateway/                 OpenAI adapter, prompts, eval hooks
 policy-engine/               RBAC, risk tiers, action/field allowlists
 approval-service/           Exact-action approvals and escalation
 connector-sdk/              Provider-neutral connector interfaces
 connectors-hostinger-mail/  Hostinger Mail API/webhook adapter
 connectors-imap-smtp/       IMAP/SMTP fallback adapter
 workbook-gateway/           Serialized .xlsx write service
 observability/              Pino, OpenTelemetry, audit helpers
 testkit/                     Fixtures, fakes, replay/eval helpers
agents/
 a01-lead-intake/  a12-daily-brief/  a13-inbox-triage/   (Sprint 1 only)
db/          migrations/ seed/ policies/   (artifacts folder — not yet populated)
deploy/      compose/ nginx/ scripts/       (compose files not yet written)
docs/        architecture/ adrs/ runbooks/
tests/       integration/ security/ e2e/ restore/
```

## Getting started (local dev)

```bash
pnpm install
cd apps/web && pnpm dev
```

Opens the console at `http://localhost:3000`. The API, worker, scheduler
are not yet implemented — this currently runs the frontend shell only.

For the database:

```bash
cd packages/db
npm install --no-audit --no-fund
npx prisma generate
npx prisma migrate dev
```

Requires a local Postgres 17 instance reachable at the `DATABASE_URL` set
in `packages/db/.env`. No Docker Compose file exists yet to provision this
automatically — see "Not yet done" above.

## Governing principles (non-negotiable)

- Every agent has exactly one named human owner, an explicit trigger, a
  human checkpoint, and an escalation path.
- Agents never act unattended on money, contracts, or external messages.
- No protected side effect may be duplicated, executed without authority,
  or left unverified.
- A requirement marked "Must" in the SRS cannot be waived by a developer or
  a model prompt — only a formal, time-bound, named exception.

## Contributing

Database, API, and event-schema changes require an ADR
(`docs/adrs/`) per the Technical Design Document's change-control policy.
Agent folders under `agents/` contain only agent-specific configuration —
shared auth, policy, audit, model, and workbook logic belongs in
`packages/`.
