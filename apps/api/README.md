# @f4w/api

NestJS ingress service for the Focus4ward governed agent runtime.

## Responsibilities

- authenticate internal event producers;
- validate canonical event envelopes;
- commit inbox, run, audit, and outbox records transactionally;
- expose liveness and database-readiness probes.

The API does not call AI providers or execute connector effects. Those actions
belong behind the worker, policy, approval, and connector boundaries.

## Endpoints

| Method | Path               | Authentication | Purpose                         |
| ------ | ------------------ | -------------- | ------------------------------- |
| GET    | `/v1/health/live`  | None           | Process liveness                |
| GET    | `/v1/health/ready` | None           | PostgreSQL readiness            |
| GET    | `/v1/health/db`    | None           | Backward-compatible DB probe    |
| POST   | `/v1/events`       | Bearer token   | Accept a strict canonical event |
| GET    | `/v1/runs`         | Bearer token   | List cursor-paginated runs      |
| GET    | `/v1/runs/:runId`  | Bearer token   | Read run evidence and decisions |

Configure the service through the repository-root `.env`; see
`.env.example`. Run it from the repository root with `pnpm dev:api`.

## Verification

```powershell
pnpm --filter @f4w/api test
pnpm test:e2e -- --runInBand
```
