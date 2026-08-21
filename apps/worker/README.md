# @f4w/worker

Durable background execution service for the Focus4ward agent runtime.

The worker starts pg-boss through the `WorkflowEngine` boundary, publishes
transactional outbox rows with stable singleton keys, and registers explicit
processors. The initial processor is deliberately limited to the synthetic
readiness agent and performs no external effect.

Unknown agent versions fail their queue job rather than being executed by a
generic fallback.

Run from the repository root:

```powershell
pnpm dev:worker
```
