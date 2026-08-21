# Backend and API testing

This runbook is the acceptance check for the current backend foundation. It
starts PostgreSQL, the NestJS API, and the durable worker; runs the automated
quality gates; and proves one event can be accepted, processed, queried, and
replayed idempotently without performing an external action.

Run every command from the repository root.

## 1. Prepare a clean clone

Required tools:

- Node.js 24.19.0 (use `.nvmrc` or `.node-version`)
- pnpm 11.22.0
- Docker with Compose

```powershell
git pull --ff-only
node --version
pnpm --version
pnpm install --frozen-lockfile
Copy-Item .env.example .env
```

Replace `INTERNAL_API_TOKEN` in `.env` with a non-placeholder local secret.
The Compose database uses host port `5433`, so a separately installed
PostgreSQL instance can remain on `5432`. If API port `3001` is occupied,
choose another free port in `.env`, such as `3101`.

## 2. Initialize PostgreSQL

```powershell
pnpm db:up
pnpm db:migrate
pnpm db:seed
```

## 3. Run the automated acceptance suite

```powershell
pnpm check
pnpm test:e2e -- --runInBand
pnpm test:integration
pnpm audit
```

All four commands must exit successfully. The integration tests use the local
PostgreSQL database and exercise the durable inbox, outbox, workflow queue,
state transitions, and database invariants.

## 4. Start the backend

```powershell
pnpm dev:backend
```

Keep this terminal open. `dev:backend` starts both the API and durable worker.
Turborepo builds their shared workspace dependencies first, so this command
also works from a fresh clone with no checked-in `dist` directories.

## 5. Exercise the running API

Open a second terminal in the repository root.

The following PowerShell script reads the local configuration, checks health,
submits a unique synthetic event, waits for the worker, queries the resulting
run, and submits the identical event again to verify idempotency.

```powershell
$configLines = Get-Content .env |
  Where-Object { $_ -match '^[A-Z_][A-Z0-9_]*=' }
$config = ConvertFrom-StringData ($configLines -join "`n")

$baseUrl = "http://127.0.0.1:$($config.PORT)"
$headers = @{ Authorization = "Bearer $($config.INTERNAL_API_TOKEN)" }

Invoke-RestMethod "$baseUrl/v1/health/live"
Invoke-RestMethod "$baseUrl/v1/health/ready"

$id = [guid]::NewGuid().ToString('N')
$now = [DateTimeOffset]::UtcNow.ToString('o')
$event = @{
  event_id = "evt_team_$id"
  event_type = 'synthetic.platform.readiness'
  occurred_at = $now
  received_at = $now
  source = 'local-cli'
  source_account = 'local'
  source_object_id = $id
  dedupe_key = "team:$id"
  schema_version = '1.0'
  payload_ref = "memory://$id"
  payload_sha256 = ('a' * 64)
  sensitivity = 'INTERNAL'
  signature_verified = $true
  trace_id = $id
} | ConvertTo-Json -Compress

$accepted = Invoke-RestMethod "$baseUrl/v1/events" `
  -Method Post `
  -Headers $headers `
  -ContentType 'application/json' `
  -Body $event
$accepted | ConvertTo-Json -Depth 10

Start-Sleep -Seconds 3

$runId = $accepted.run_ids[0]
$run = Invoke-RestMethod "$baseUrl/v1/runs/$runId" -Headers $headers
$run | ConvertTo-Json -Depth 10

$replayed = Invoke-RestMethod "$baseUrl/v1/events" `
  -Method Post `
  -Headers $headers `
  -ContentType 'application/json' `
  -Body $event
$replayed | ConvertTo-Json -Depth 10

Invoke-RestMethod "$baseUrl/v1/runs?limit=10&state=COMPLETED" `
  -Headers $headers | ConvertTo-Json -Depth 10
```

Expected results:

- `/v1/health/live` returns `status: ok`.
- `/v1/health/ready` returns `status: ok` and confirms the database check.
- The first event response has `disposition: ACCEPTED` and one run ID.
- After the worker processes it, the run is `COMPLETED` with six recorded
  lifecycle steps.
- Replaying the identical event returns `disposition: DUPLICATE` with the same
  run ID; it must not create a second run.
- The synthetic readiness processor performs no provider call or other
  external effect.

## 6. Verify important rejection paths

An unauthenticated protected request must return HTTP `401`:

```powershell
try {
  Invoke-RestMethod "$baseUrl/v1/runs"
  throw 'Expected an HTTP 401 response'
} catch {
  if ($_.Exception.Response.StatusCode.value__ -ne 401) { throw }
  'PASS: unauthenticated request was rejected with HTTP 401'
}
```

The API must also return HTTP `409` if a caller reuses a deduplication key with
different payload content. The automated end-to-end suite covers this case.

## 7. Report results

Include the following in a team test report:

- commit SHA (`git rev-parse --short HEAD`);
- Node.js, pnpm, and Docker versions;
- whether all four automated commands passed;
- the accepted run ID and its final state;
- any failing command, HTTP status, response body, and relevant API/worker log;
- operating system and any non-default ports (never include the token).

## 8. Stop the environment

Press `Ctrl+C` in the backend terminal, then stop PostgreSQL without deleting
its data:

```powershell
pnpm db:down
```

Do not add `--volumes` unless the local database is disposable and an explicit
destructive reset is intended.
