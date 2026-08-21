import { createServer } from "node:http";

const port = Number(process.argv[2] ?? 4310);
const runId = "e1b99518-d71b-4522-8090-d3e3291bfa14";
const secondRunId = "70fdd39c-ab22-4cef-9b70-91de21cd2f24";
const summary = {
  runId,
  eventId: "evt-ci-001",
  eventType: "synthetic.platform.readiness",
  agentId: "platform.synthetic-readiness",
  agentName: "Platform synthetic readiness",
  agentOwner: "platform-engineering",
  agentVersion: 1,
  state: "COMPLETED",
  riskTier: "TIER_1_OBSERVE_DRAFT",
  correlationId: "corr-ci-001",
  startedAt: "2026-08-21T09:00:00.000Z",
  completedAt: "2026-08-21T09:00:04.000Z",
  errorClass: null,
};
const failed = {
  ...summary,
  runId: secondRunId,
  eventId: "evt-ci-002",
  state: "FAILED",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  correlationId: "corr-ci-002",
  completedAt: "2026-08-21T09:04:04.000Z",
  errorClass: "ConnectorTimeout",
};

createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`);
  if (url.pathname === "/v1/health/live")
    return json(response, 200, { status: "ok" });
  if (request.headers.authorization !== "Bearer ci-web-internal-token") {
    return apiError(response, 401, "UNAUTHORIZED", "Authentication required");
  }
  if (url.searchParams.get("agent_id") === "simulate-outage") {
    return apiError(
      response,
      503,
      "SERVICE_UNAVAILABLE",
      "Synthetic API outage",
    );
  }
  if (url.pathname === "/v1/operations/overview") {
    return json(response, 200, {
      generatedAt: "2026-08-21T10:00:00.000Z",
      window: url.searchParams.get("window") ?? "24h",
      totals: {
        runs: 2,
        active: 0,
        completed: 1,
        failed: 1,
        waitingApproval: 0,
      },
      byState: [
        { state: "COMPLETED", count: 1 },
        { state: "FAILED", count: 1 },
      ],
      byAgent: [
        {
          agentId: summary.agentId,
          agentName: summary.agentName,
          count: 2,
          failed: 1,
          active: 0,
        },
      ],
      recentRuns: [failed, summary],
    });
  }
  if (url.pathname === "/v1/runs") {
    const state = url.searchParams.get("state");
    const cursor = url.searchParams.get("cursor");
    const items = cursor
      ? [summary]
      : state === "FAILED"
        ? [failed]
        : [failed, summary];
    return json(response, 200, {
      items,
      next_cursor: cursor ? null : "ci-page-2",
    });
  }
  if (
    url.pathname === `/v1/runs/${runId}` ||
    url.pathname === `/v1/runs/${secondRunId}`
  ) {
    const selected = url.pathname.endsWith(secondRunId) ? failed : summary;
    const sensitive = ["administrator", "developer", "auditor"].includes(
      String(request.headers["x-f4w-test-role"]),
    );
    return json(response, 200, {
      run: {
        ...selected,
        source: "ci-fixture",
        currentSourceRevision: "revision-42",
        errorDetail: sensitive
          ? { provider: "synthetic", retryable: true }
          : null,
      },
      steps: [
        {
          stepId: "8cd2b83c-05d6-4b98-8c61-72997f296a32",
          runId: selected.runId,
          sequence: 0,
          attempt: 1,
          stepType: "validate_envelope",
          state: "SUCCEEDED",
          inputHash: "a".repeat(64),
          outputHash: "b".repeat(64),
          evidenceRef: "memory://evidence",
          errorClass: null,
          actor: "runtime",
          occurredAt: "2026-08-21T09:00:01.000Z",
        },
      ],
      approvals: [],
      actions: [],
      audit: [
        {
          auditId: "3ee8e4c1-200f-4693-bd8d-2afb0b16bf62",
          runId: selected.runId,
          actor: "runtime",
          action: "run.started",
          target: selected.runId,
          environment: "ci",
          occurredAt: "2026-08-21T09:00:00.000Z",
          detail: sensitive ? { source: "fixture" } : null,
          evidenceHash: null,
          traceId: "c".repeat(32),
        },
      ],
      redactedFields: sensitive ? [] : ["run.errorDetail", "audit[].detail"],
    });
  }
  return apiError(response, 404, "NOT_FOUND", "Run not found");
}).listen(port, "127.0.0.1", () =>
  console.log(`Mock API listening on ${port}`),
);

function json(response, status, value) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(value));
}
function apiError(response, statusCode, code, message) {
  json(response, statusCode, {
    statusCode,
    code,
    message,
    requestId: "mock-request-id",
  });
}
