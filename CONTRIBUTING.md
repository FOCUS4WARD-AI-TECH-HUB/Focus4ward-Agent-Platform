# Contributing

This repository uses one pnpm workspace and one lockfile at the repository
root. Run package-manager commands from the root unless a package's
documentation explicitly says otherwise.

## Prerequisites

- Node.js 24.19.0 (Active LTS)
- pnpm 11.22.0
- Docker with Compose (for PostgreSQL 18.4 development)

Use `.nvmrc` or `.node-version` before installing. Node.js 26 is intentionally
not supported until it reaches LTS and the repository's dependencies have been
validated against it.

Install and verify the repository:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm audit
```

For the first install before a lockfile update, use `pnpm install`. Commit
the resulting root `pnpm-lock.yaml` with the manifest change.

## Common commands

```bash
pnpm dev          # web, API, and durable worker
pnpm dev:web      # frontend only
pnpm dev:api      # API only
pnpm dev:backend  # API and worker
pnpm dev:worker   # worker only
pnpm db:up        # local PostgreSQL 18.4
pnpm db:migrate   # apply committed Drizzle migrations
pnpm db:seed      # idempotent local readiness seed
pnpm db:down      # stop local PostgreSQL
pnpm check        # lint, typecheck, unit tests, and builds
pnpm test:e2e     # API end-to-end tests
pnpm test:integration # PostgreSQL durability and invariant checks
pnpm audit        # fail on moderate/high/critical advisories
pnpm versions:check # report newer dependency releases
```

Copy `.env.example` to `.env` and replace its local internal API token. The
Compose database is published on port `5433` by default; set `POSTGRES_PORT`
and update `DATABASE_URL` together if that port is unavailable. Never commit
`.env` files.

Before handing backend work to another team member, complete
[`docs/runbooks/backend-api-testing.md`](docs/runbooks/backend-api-testing.md)
and include its test-report fields in the handoff.

## Workspace rules

- Deployable services live in `apps/`.
- Reusable code with a package manifest lives in `packages/` and uses an
  `@f4w/*` name.
- Agent folders contain agent-specific definitions, not shared runtime code.
- Add dependencies with a filter, for example
  `pnpm --filter @f4w/api add package-name`.
- Treat major upgrades as compatibility work: review peer ranges, regenerate
  the root lockfile, and run the full verification suite.
- Do not commit `node_modules`, generated clients, `.next`, `dist`,
  coverage, editor settings, logs, or local secrets.
- Database, public contract, and major architecture changes require an ADR in
  `docs/adrs/`.
