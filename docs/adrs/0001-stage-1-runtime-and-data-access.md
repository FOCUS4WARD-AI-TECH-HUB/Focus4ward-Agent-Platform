# ADR-0001: Stage 1 runtime and data access

- Status: Accepted
- Date: 2026-08-20
- Decision owner: CTO / platform owner
- Supersedes: undocumented Prisma scaffold

## Context

The Software Requirements Specification defines mandatory behavior. The
Technical Design Document defines the approved implementation approach, and
the Technical Implementation Pack defines the agent portfolio, delivery
controls, and acceptance evidence. The repository was bootstrapped with
Prisma even though the approved design specifies Drizzle ORM and
`node-postgres` for explicit transaction and SQL control.

The runtime must implement durable inbox/outbox transactions, append-only
state history, exact-action approvals, idempotent protected actions, and
database-enforced invariants. There is no production data or released runtime
depending on the Prisma scaffold.

## Decision

Stage 1 uses:

- TypeScript on the repository-pinned Node.js LTS;
- NestJS for the API and webhook boundary;
- Drizzle ORM with `node-postgres` for application data access;
- reviewed SQL migrations for constraints that are not safely represented by
  the ORM schema;
- PostgreSQL for runtime state, the transactional inbox/outbox, audit
  evidence, and pg-boss job durability;
- pg-boss behind a provider-neutral `WorkflowEngine` interface;
- Zod contracts shared by API, runtime, workers, agents, and tests.

PostgreSQL 18 replaces the documents' PostgreSQL 17 pin as a maintenance
upgrade. This changes neither the ownership model nor the architecture.

Prisma is removed before feature development. No second ORM may be introduced
without a superseding ADR and migration/rollback plan.

## Consequences

- Transaction boundaries and SQL invariants remain visible and reviewable.
- Migrations may contain explicit SQL in addition to generated Drizzle SQL.
- Provider SDKs remain outside agent modules.
- Agent modules cannot access the database directly; they use runtime service
  interfaces and canonical contracts.
- The initial migration is replaced while the project has no production data.
  Any future destructive baseline replacement requires a data migration and
  restore plan.

## Verification

- A duplicate canonical event produces one inbox record and at most one run
  per subscribed agent version.
- A new database connection can observe and safely replay the persisted event.
- Illegal run transitions and stale/duplicate protected actions are rejected.
- CI runs migration, type, unit, integration, and security checks.
