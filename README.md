# Focus4ward Agent Ecosystem

Internal control plane for Focus4ward AI Enterprises. The platform is designed
to run multiple named agents through one governed runtime with persisted
events, policy checks, human approvals, idempotent actions, and a complete
audit trail.

## Current status

This repository is an early governed-platform foundation:

- `apps/web` is a Next.js operations-console shell.
- `apps/api` is a NestJS API with health and authenticated event-ingestion
  endpoints.
- `packages/contracts` owns strict event, action, risk, and lifecycle contracts.
- `packages/db` owns Drizzle schemas, reviewed SQL migrations, and PostgreSQL
  safety invariants.
- `packages/runtime` owns durable event acceptance, workflow transitions, and
  the `WorkflowEngine` boundary backed by pg-boss.
- `apps/worker` publishes the transactional outbox, runs registered
  processors, and gates external-effect runs on `@f4w/policy-engine` and
  `@f4w/approval-service` before they execute.
- `apps/scheduler` is connected to the real event pipeline and submits the
  canonical events that registered agents subscribe to.
- All 14 agents from the Implementation Pack (A-01 through A-14) are
  implemented and registered end-to-end: seeded, event/schedule-triggered,
  routed through `apps/worker/src/agent-runner.ts`'s shared state machine,
  and gated by policy and approval at each agent's documented risk tier —
  per explicit product direction to implement the full portfolio rather than
  the pack's Sprint 1 subset. See
  `docs/adrs/0003-all-agents-synthetic-spine.md` for the decision and its
  boundary: every agent reasons over synthetic/mock data, and mail-shaped
  agents (roughly half of them) deliver through
  `@f4w/connectors-imap-smtp`'s SMTP connector to a local dev mail catcher
  only (dev-only; see ADR-0002) — none of the 14 perform a real effect
  against a real CRM, Notion, Zoom, Drive, accounting, avatar-rendering, or
  e-sign system, because none of those providers are chosen or credentialed.
- `packages/agent-registry` gates every run at its `VALIDATING` step: a run
  is rejected unless its agent version is `ACTIVE` and its agent definition
  is still active, so retiring a version stops in-flight runs too.
- `packages/ai-gateway` produces every agent's copy: the agent's generator
  supplies the (still synthetic) facts, and the model turns them into the
  deliverable, under a per-agent system prompt carrying that agent's
  autonomy boundary. Needs `ANTHROPIC_API_KEY`; without one the worker
  starts but each run fails at its model step rather than emitting
  un-modelled output. See ADR-0004. Agent *routing* remains a literal
  `agentId` lookup rather than a registry-driven one.
- `packages/observability` and `packages/testkit` are implemented but not
  yet integrated anywhere.
- `packages/connector-sdk` and `packages/connectors-imap-smtp` are
  implemented; `connectors-hostinger-mail` and `workbook-gateway` remain
  placeholders.

The repository uses a single pnpm lockfile and a Turborepo task graph. Do not
install dependencies separately inside an app or commit generated output.

## Prerequisites

- Node.js 24.19.0 (Active LTS)
- pnpm 11.22.0
- Docker with Compose for local PostgreSQL 18.4

Node.js 26 is a Current release, not an LTS release. Use the repository's
`.nvmrc` or `.node-version` before installing dependencies:

```bash
nvm install 24.19.0
nvm use 24.19.0
node --version
pnpm --version
```

## Start locally

Run all commands from the repository root:

```bash
pnpm install
pnpm db:up
Copy-Item .env.example .env
pnpm db:migrate
pnpm db:seed
pnpm dev
```

The web app starts on `http://localhost:3000`; the API uses `PORT` (default
`3001`), and the worker runs beside it. API readiness is available at
`GET /v1/health/ready`. `pnpm db:up` also starts a `mailpit` container that
catches mail the worker sends locally — view it at `http://localhost:8025`.

The checked-in Compose service publishes PostgreSQL on port `5433` by default
to avoid colliding with a host PostgreSQL installation. Set `POSTGRES_PORT`
before `pnpm db:up` to override it, and update `DATABASE_URL` to match. Copy
`.env.example` to `.env`, replace `INTERNAL_API_TOKEN`, and never commit the
result. Production intentionally fails closed when `DATABASE_URL` or internal
API authentication is missing.

If this machine has a database volume from the previous Prisma scaffold, read
[`docs/runbooks/local-database-transition.md`](docs/runbooks/local-database-transition.md)
before migrating it. The repository never deletes or rewrites an existing
volume automatically.

Submit canonical internal events to `POST /v1/events` with
`Authorization: Bearer <INTERNAL_API_TOKEN>`. This endpoint persists control
plane work. Mail-shaped agents can send an approved action through the
dev-only SMTP connector (ADR-0002); no production provider connector is
enabled. The same internal authentication protects
cursor-paginated `GET /v1/runs` and
bounded `GET /v1/runs/:runId` operational read models for the future console.
For the complete team acceptance procedure and copy-paste API smoke test, use
[`docs/runbooks/backend-api-testing.md`](docs/runbooks/backend-api-testing.md).

## Root commands

| Command                       | Purpose                                        |
| ----------------------------- | ---------------------------------------------- |
| `pnpm dev`                    | Run all implemented development servers        |
| `pnpm dev:web`                | Run only the Next.js app                       |
| `pnpm dev:api`                | Run only the NestJS API                        |
| `pnpm dev:backend`            | Run API and durable worker together            |
| `pnpm dev:worker`             | Run only the durable worker                    |
| `pnpm build`                  | Build packages in dependency order             |
| `pnpm lint`                   | Lint every workspace that provides a lint task |
| `pnpm typecheck`              | Type-check every implemented workspace         |
| `pnpm test`                   | Run unit tests                                 |
| `pnpm test:e2e`               | Run API end-to-end tests                       |
| `pnpm test:integration`       | Verify durable ingestion against PostgreSQL    |
| `pnpm check`                  | Run lint, type checks, tests, and builds       |
| `pnpm db:migrate`             | Apply committed Drizzle migrations             |
| `pnpm db:seed`                | Idempotently seed local readiness data         |
| `pnpm db:up` / `pnpm db:down` | Start or stop local PostgreSQL                 |

Turborepo builds `@f4w/db` before `@f4w/api` because the API declares it as a
workspace dependency. CI uses the same `pnpm check` command as developers.

## Repository layout

```text
apps/
  web/                 Next.js operations and approval console
  api/                 NestJS API and provider-webhook entry point
  worker/              Durable outbox, registered agent processors, and the
                        policy/approval gate for external-effect runs
  scheduler/           Connected to the real event pipeline; submits
                        canonical events for registered agents
packages/
  db/                  Drizzle schemas, migrations, and @f4w/db client
  contracts/           Shared API, event, action, and lifecycle contracts
  runtime/             Workflow state machine, inbox/outbox, queue boundary
  agent-registry/      Implemented; gates every run at VALIDATING on agent
                        version status and agent active state
  ai-gateway/          Implemented; generates every agent's copy (ADR-0004)
  policy-engine/       Implemented; active in the worker's approval gate
  approval-service/    Implemented; active in the worker's approval gate
  connector-sdk/       Implemented provider-neutral connector interface
  connectors-imap-smtp/ Implemented dev-only SMTP mail connector (ADR-0002)
  connectors-hostinger-mail/ Placeholder
  workbook-gateway/    Placeholder
  observability/       Implemented; not yet integrated anywhere
  testkit/             Implemented; not yet integrated anywhere
agents/                All 14 registered end-to-end (seeded, triggered, routed,
                        gated) against synthetic data — see ADR-0003
  a01-lead-intake/          A-01 Lead Intake & Routing
  a02-event-followup/       A-02 Event Follow-up
  a03-crm-next-best-action/ A-03 CRM Next-Best-Action
  a04-content-factory/      A-04 Content Factory
  a05-repurposing/          A-05 Repurposing
  a06-avatar-class-production/ A-06 Avatar Class Production
  a07-audit-evidence/       A-07 Audit Evidence
  a08-revenue-cash/         A-08 Revenue & Cash
  a09-proposal-sow/         A-09 Proposal & SOW
  a10-discovery-summarizer/ A-10 Discovery Summarizer
  a11-knowledge-reconciliation/ A-11 Knowledge Reconciliation
  a12-daily-brief/          A-12 Daily Brief
  a13-inbox-triage/         A-13 Inbox Triage
  a14-notion-sync/          A-14 Notion Sync
db/                    Reserved database artifacts outside the DB package
deploy/compose/        Local infrastructure definitions
docs/                  Requirements, architecture, ADRs, and runbooks
```

Empty planned directories intentionally contain `.gitkeep`. Add a
`package.json` only when a directory becomes an actual workspace package.

## Architecture direction

```text
Trigger (webhook, schedule, or manual request)
  -> durable event inbox
  -> versioned agent registry
  -> minimum-necessary context
  -> centralized AI gateway
  -> policy engine
  -> human checkpoint when required
  -> idempotent action executor
  -> audit log and outbox
```

Most of this pipeline now runs. The versioned agent registry gates every run
on its agent version being `ACTIVE` and its agent being active;
minimum-necessary context bounds what the model sees to the run's routing
and classification facts; and the AI gateway generates the copy (ADR-0004).
What remains synthetic is the *data* those agents reason over — every
agent's facts still come from a mock generator, not a real business system.
The action executor stage is real for mail-shaped agents only
(roughly half of the 14; see `docs/adrs/0003-all-agents-synthetic-spine.md`),
and only against the local dev mail catcher (ADR-0002) — production mailbox
credentials and every other provider integration remain open decision gates.

The governing requirements are in `docs/`. Drizzle ORM plus `node-postgres` is
the approved data-access stack; pg-boss is accessed only through the runtime's
`WorkflowEngine` interface. Business systems remain the systems of record;
PostgreSQL stores control-plane state. See
`docs/adrs/0001-stage-1-runtime-and-data-access.md` for the locked decision.

## Team conventions

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing dependencies or adding
a workspace. In particular:

- use pnpm only and commit the root `pnpm-lock.yaml`;
- use `@f4w/*` names for internal workspaces;
- keep shared code in `packages/`, not in an agent folder;
- never commit dependencies, build output, generated code, editor
  state, or `.env` files; and
- record database, contract, and significant architecture decisions in
  `docs/adrs/`.

The one-time history cleanup is complete. Do not merge branches based on the
pre-cleanup history; follow `docs/runbooks/git-history-cleanup.md` if an old
clone or branch is discovered.

The supported runtime and dependency policy is documented in
`docs/architecture/technology-baseline.md`.
