# Specification conformance

Last reviewed: 2026-08-31

## Authority order

1. The Software Requirements Specification defines mandatory product and
   safety behavior.
2. The Technical Design Document defines the approved implementation design.
3. The Technical Implementation Pack defines agent contracts, backlog,
   acceptance evidence, rollout, and operations.
4. Accepted ADRs control intentional implementation deviations and
   supersessions.

Examples and diagrams never override the approved narrative or an accepted
ADR.

## Resolved implementation interpretation

| Topic                | Authoritative Stage 1 interpretation                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------- |
| Language             | TypeScript across apps, workers, packages, connectors, and agents                                         |
| API                  | NestJS; FastAPI references in an older diagram are non-authoritative                                      |
| Workflow             | PostgreSQL state machine and pg-boss behind `WorkflowEngine`                                              |
| Events               | PostgreSQL transactional outbox; Pub/Sub/Kafka are deferred                                               |
| Data access          | Drizzle ORM and `node-postgres`; see ADR-0001                                                             |
| Database             | PostgreSQL 18 maintenance baseline; the documents' PostgreSQL 17 architecture remains otherwise unchanged |
| Mail                 | Provider-neutral `MailProvider`; Hostinger Mail preferred and IMAP/SMTP fallback                          |
| Agent modules        | TypeScript module contract from TDD section 11.2; Python filenames in the pack are stale examples         |
| First vertical slice | All 14 agents (A-01 through A-14) run in shadow/draft/approval-gated mode per ADR-0003, per explicit product direction to implement the full portfolio rather than Sprint 1's three. Copy is model-generated through the AI gateway under per-agent autonomy-boundary prompts (ADR-0004); the facts beneath it remain synthetic. Mail-shaped agents send real mail only to a local dev mail catcher (ADR-0002), never a production mailbox |

## Known document drift

- The pack includes an older FastAPI/Temporal/Pub/Sub deployment diagram.
- A shared-runtime diagram labels the mail source Gmail even though provider
  discovery and Hostinger-first adapters are the approved approach.
- Some A-13 examples use Google-specific `historyId` and Pub/Sub terminology.
  Implementations must use provider-neutral cursor and delivery identifiers.
- The pack's illustrative agent directory contains Python filenames; the TDD
  defines the authoritative TypeScript contract.
- All 14 `agents/*` packages use a flat `src/` layout (definition + schemas
  + generator), not the TDD section 11.2 directory shape
  (`prompts/`, `policy.ts`, `evals/`, `runbook.md`) — those subdirectories
  would be empty scaffolding today since no agent calls the AI gateway or an
  eval harness yet (see ADR-0003).
- `Planned` and `In Production`/`In Progress` workbook enum conflicts remain a
  business decision and block affected write paths.
- Notion `CLASS_LIBRARY` writeback remains disabled until its ownership rule is
  approved.

## Unresolved decision gates

The following require named business/operations evidence before their
dependent production capability is enabled:

- source-of-truth field ownership and workbook enum remediation;
- actual mailbox providers, identities, scopes, retention, and revoke paths;
- authentication provider and privileged-role controls;
- RPO, RTO, availability target, and off-server backup destination;
- data retention and legal-hold rules;
- Notion writeback fields and conflict resolution;
- campaign, Zoom, CRM, finance, and media provider selections.

These gates do not block implementing the synthetic runtime spine. They do
block real credentials, real data, writeback, and external effects.
