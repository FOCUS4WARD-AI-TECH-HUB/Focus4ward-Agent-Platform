import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  agentDefinitions,
  agentVersions,
  approvalDecisions,
  approvalRequests,
  createDatabase,
  eventInbox,
  outboxEvents,
  workflowRuns,
} from "@f4w/db";
import { and, eq } from "drizzle-orm";
import { ApprovalRequestService } from "./approval-request.service";
import {
  ApprovalAlreadyDecidedError,
  ApprovalExpiredError,
  ApprovalNotFoundError,
  ApprovalWorkflowService,
} from "./approval-workflow.service";

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://f4w:f4w_dev_password@127.0.0.1:5433/f4w_dev";

const connection = createDatabase({
  connectionString: databaseUrl,
  max: 2,
  applicationName: "f4w-approval-integration-test",
});
const db = connection.db;

const suffix = randomUUID();
const agentId = `integration.approval.${suffix}`;

/** Creates a run parked at WAITING_FOR_APPROVAL, the state a decision acts on. */
async function seedRun(): Promise<string> {
  await db.insert(agentDefinitions).values({
    agentId,
    name: "Approval integration agent",
    ownerName: "platform-engineering",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    active: true,
  });

  const [version] = await db
    .insert(agentVersions)
    .values({
      agentId,
      version: 1,
      status: "ACTIVE",
      configHash: "a".repeat(64),
      definition: { mode: "integration" },
      releasedAt: new Date(),
    })
    .returning({ agentVersionId: agentVersions.agentVersionId });
  assert.ok(version);

  const eventId = `evt_${suffix}`;
  const now = new Date();
  const eventType = `approval.integration.${suffix}`;
  const envelope = {
    event_id: eventId,
    event_type: eventType,
    occurred_at: now.toISOString(),
    received_at: now.toISOString(),
    source: "integration-test",
    source_account: "local",
    source_object_id: suffix,
    dedupe_key: `approval:${suffix}`,
    schema_version: "1.0",
    payload_ref: `memory://${suffix}`,
    payload_sha256: "b".repeat(64),
    sensitivity: "CONFIDENTIAL" as const,
    signature_verified: true,
    trace_id: "c".repeat(32),
  };

  await db.insert(eventInbox).values({
    eventId,
    eventType,
    occurredAt: now,
    receivedAt: now,
    source: envelope.source,
    sourceAccount: envelope.source_account,
    sourceObjectId: envelope.source_object_id,
    dedupeKey: envelope.dedupe_key,
    schemaVersion: envelope.schema_version,
    payloadRef: envelope.payload_ref,
    payloadSha256: envelope.payload_sha256,
    sensitivity: envelope.sensitivity,
    signatureVerified: envelope.signature_verified,
    traceId: envelope.trace_id,
    acceptedEnvelope: envelope,
  });

  const runId = randomUUID();
  await db.insert(workflowRuns).values({
    runId,
    eventId,
    agentVersionId: version.agentVersionId,
    state: "WAITING_FOR_APPROVAL",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  });

  return runId;
}

/**
 * `label` keeps each fixture's protected action distinct: createRequest is
 * idempotent on the action hash, so two identical actions on one run return
 * the same approval rather than a second one.
 */
async function createRequest(
  requests: ApprovalRequestService,
  runId: string,
  expiresAt: Date,
  label: string,
): Promise<string> {
  return requests.createRequest({
    runId,
    action: {
      connector: "mail",
      operation: "send_brief",
      target: "ops@dev.local",
      arguments: { eventType: "approval.integration", label },
      source_revision: `rev-${label}`,
      policy_version: "tier-3-approval-required",
    },
    contextRevision: "rev-1",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    reason: "integration test",
    requiredRole: "agent-owner",
    expiresAt,
  });
}

/**
 * Asserts the append-only invariant that makes cleanup impossible on
 * purpose: approval_request and approval_decision_record reject DELETE (see
 * packages/db/migrations/0001_runtime_invariants.sql), so an approval and
 * its decision cannot be erased after the fact. That FK chain then pins the
 * run, event and agent rows too, which is why this test leaves its fixtures
 * behind rather than tidying up — every run uses a unique suffix so they
 * never collide.
 */
/**
 * Drizzle wraps driver errors (DrizzleQueryError -> cause: DatabaseError),
 * so the invariant's message lives on the cause, not the thrown error.
 */
function causeChainMatches(error: unknown, pattern: RegExp): boolean {
  let current: unknown = error;
  for (let depth = 0; current && depth < 10; depth += 1) {
    const message = (current as { message?: unknown }).message;
    if (typeof message === "string" && pattern.test(message)) {
      return true;
    }
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}

async function assertApprovalTrailIsImmutable(runId: string): Promise<void> {
  await assert.rejects(
    db.delete(approvalRequests).where(eq(approvalRequests.runId, runId)),
    (error: unknown) => causeChainMatches(error, /append-only/i),
    "approval requests must not be deletable",
  );

  await assert.rejects(
    db.delete(workflowRuns).where(eq(workflowRuns.runId, runId)),
    (error: unknown) =>
      causeChainMatches(error, /violates .*foreign key|append-only/i),
    "a run with approvals against it must not be deletable",
  );
}

async function main(): Promise<void> {
  const requests = new ApprovalRequestService(db);
  const workflow = new ApprovalWorkflowService(db);
  const runId = await seedRun();

  try {
    // A decision on an unknown approval is refused.
    await assert.rejects(
      workflow.submitDecision({
        approvalId: randomUUID(),
        actor: "tester",
        decision: "APPROVED",
      }),
      ApprovalNotFoundError,
    );

    // An expired approval can no longer be decided, so a run cannot be
    // approved after its window has closed.
    const expiredId = await createRequest(
      requests,
      runId,
      new Date(Date.now() - 60_000),
      "expired",
    );
    await assert.rejects(
      workflow.submitDecision({
        approvalId: expiredId,
        actor: "tester",
        decision: "APPROVED",
      }),
      ApprovalExpiredError,
    );

    // A live approval is decided once, and that decision emits the outbox
    // event the worker needs to resume the parked run.
    const liveId = await createRequest(
      requests,
      runId,
      new Date(Date.now() + 60 * 60_000),
      "live",
    );
    await workflow.submitDecision({
      approvalId: liveId,
      actor: "approver@dev.local",
      decision: "APPROVED",
      comment: "looks right",
    });

    const decision = await workflow.getDecision(liveId);
    assert.ok(decision, "decision was recorded");
    assert.equal(decision.decision, "APPROVED");
    assert.equal(decision.actor, "approver@dev.local");

    const [resumeEvent] = await db
      .select()
      .from(outboxEvents)
      .where(
        and(
          eq(outboxEvents.aggregateId, runId),
          eq(outboxEvents.eventType, "workflow.run.decided"),
        ),
      )
      .limit(1);
    assert.ok(resumeEvent, "an outbox event was published to resume the run");

    // The core guarantee: the same approval cannot be decided twice, so a
    // rejected action cannot later be re-approved by a second actor.
    await assert.rejects(
      workflow.submitDecision({
        approvalId: liveId,
        actor: "someone-else@dev.local",
        decision: "REJECTED",
      }),
      ApprovalAlreadyDecidedError,
    );

    const stillOne = await db
      .select()
      .from(approvalDecisions)
      .where(eq(approvalDecisions.approvalId, liveId));
    assert.equal(stillOne.length, 1, "exactly one decision survives");

    await assertApprovalTrailIsImmutable(runId);

    console.log("approval-service integration checks passed");
  } finally {
    await connection.pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
