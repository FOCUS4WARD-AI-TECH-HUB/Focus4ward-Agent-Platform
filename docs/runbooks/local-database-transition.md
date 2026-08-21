# Local database transition: Prisma scaffold to Drizzle foundation

## Purpose

The Stage 1 foundation replaces the scaffold-era Prisma model with the
governed Drizzle schema. The entities and invariants changed materially, so an
existing local volume is not modified or deleted automatically.

This runbook applies only to developer machines. Never use these reset steps
for a shared, staging, or production database.

## Determine whether the volume contains valuable data

Start the database and inspect the old tables before choosing a path:

```powershell
pnpm db:up
docker compose -f deploy/compose/docker-compose.dev.yml exec postgres `
  psql -U f4w -d f4w_dev -c "\dt runtime.*"
```

If any local data must be retained, stop here. Take a logical backup and have
the platform owner approve a purpose-built data mapping before applying the
new baseline:

```powershell
docker compose -f deploy/compose/docker-compose.dev.yml exec -T postgres `
  pg_dump -U f4w -d f4w_dev -Fc > f4w_dev_before_drizzle.dump
```

The dump can contain confidential data. Store it outside the repository and
handle it under the applicable retention policy.

## Reset a disposable scaffold-era volume

The following command permanently deletes the Compose database volume. Run it
only after confirming that the local database contains no valuable data:

```powershell
docker compose -f deploy/compose/docker-compose.dev.yml down --volumes
pnpm db:up
Copy-Item .env.example .env
pnpm db:migrate
pnpm db:seed
pnpm test:integration
```

Replace `INTERNAL_API_TOKEN` in `.env` before starting the API. A successful
second `pnpm db:migrate` is expected and verifies migration idempotency.

## Port behavior

The Compose database publishes port `5433` by default so it does not collide
with a host PostgreSQL installation on the conventional port `5432`. To use a
different port, set `POSTGRES_PORT` before `pnpm db:up` and update
`DATABASE_URL` to the same port.
