# Contributing

This repository uses one pnpm workspace and one lockfile at the repository
root. Run package-manager commands from the root unless a package's
documentation explicitly says otherwise.

## Prerequisites

- Node.js 24
- pnpm 11.22.0
- Docker with Compose (for database-backed development)

Install and verify the repository:

```bash
pnpm install --frozen-lockfile
pnpm check
```

For the first install before a lockfile update, use `pnpm install`. Commit
the resulting root `pnpm-lock.yaml` with the manifest change.

## Common commands

```bash
pnpm dev          # web on :3000 and API on :3001
pnpm dev:web      # frontend only
pnpm dev:api      # API only
pnpm db:up        # local PostgreSQL 17
pnpm db:down      # stop local PostgreSQL
pnpm check        # lint, typecheck, unit tests, and builds
pnpm test:e2e     # API end-to-end tests
```

Copy `packages/db/.env.example` to `packages/db/.env` if the database URL
differs from the Compose default. Never commit `.env` files.

## Workspace rules

- Deployable services live in `apps/`.
- Reusable code with a package manifest lives in `packages/` and uses an
  `@f4w/*` name.
- Agent folders contain agent-specific definitions, not shared runtime code.
- Add dependencies with a filter, for example
  `pnpm --filter @f4w/api add package-name`.
- Do not commit `node_modules`, generated Prisma clients, `.next`, `dist`,
  coverage, editor settings, logs, or local secrets.
- Database, public contract, and major architecture changes require an ADR in
  `docs/adrs/`.
