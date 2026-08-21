import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  actionLedger,
  agentDefinitions,
  agentVersions,
  approvalDecisions,
  approvalRequests,
  createDatabase,
  eventInbox,
  outboxEvents,
  triggerSubscriptions,
  workflowRuns,
  workflowSteps,
} from "@f4w/db";
import { eq } from "drizzle-orm";
import { EventInboxService } from "./event-inbox.service";
import { OutboxDispatcher } from "./outbox-dispatcher";
import { PgBossWorkflowEngine } from "./pg-boss-workflow-engine";
import { RunQueryService } from "./run-query.service";

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://f4w:f4w_dev_password@127.0.0.1:5433/f4w_dev";

function openDatabase() {
  const connection = createDatabase({
    connectionString: databaseUrl,
    max: 2,
    applicationName: "f4w-runtime-integration-test",
  });
  return { pool: connection.pool, database: connection.db };
}

function databaseErrorCode(error: unknown): string | undefined {
  let current: unknown = error;
  while (current && typeof current === "object") {
    if ("code" in current && typeof current.code === "string") {
      return current.code;
    }
    current = "cause" in current ? current.cause : undefined;
  }
  return undefined;
}

const suffix = randomUUID();
const agentId = `integration.synthetic.${suffix}`;
const eventId = `evt_${suffix}`;
const eventType = `synthetic.platform.ready_${suffix}`;
const now = new Date().toISOString();

async function main(): Promise<void> {
  let connection = openDatabase();
  let engine: PgBossWorkflowEngine | undefined;

  try {
    await connection.database.insert(agentDefinitions).values({
      agentId,
      name: "Synthetic integration agent",
      ownerName: "platform-engineering",
      riskTier: "TIER_1_OBSERVE_DRAFT",
      active: true,
    });

    const [version] = await connection.database
      .insert(agentVersions)
      .values({
        agentId,
        version: 1,
        status: "ACTIVE",
        configHash: "a".repeat(64),
        definition: { mode: "synthetic", effects: "none" },
        releasedAt: new Date(),
      })
      .returning({ agentVersionId: agentVersions.agentVersionId });

    assert.ok(version);

    await connection.database.insert(triggerSubscriptions).values({
      agentVersionId: version.agentVersionId,
      eventType,
      source: "integration-test",
    });

    const event = {
      event_id: eventId,
      event_type: eventType,
      occurred_at: now,
      received_at: now,
      source: "integration-test",
      source_account: "local",
      source_object_id: suffix,
      dedupe_key: `synthetic:${suffix}`,
      correlation_id: `correlation:${suffix}`,
      schema_version: "1.0",
      payload_ref: `memory://${suffix}`,
      payload_sha256: "b".repeat(64),
      sensitivity: "INTERNAL" as const,
      signature_verified: true,
      trace_id: "c".repeat(32),
    };

    const accepted = await new EventInboxService(connection.database).accept(
      event,
    );
    assert.equal(accepted.disposition, "ACCEPTED");
    assert.equal(accepted.run_ids.length, 1);
    const runId = accepted.run_ids[0]!;

    await connection.pool.end();
    connection = openDatabase();

    const replayed = await new EventInboxService(connection.database).accept(
      event,
    );
    assert.deepEqual(replayed, {
      event_id: eventId,
      disposition: "DUPLICATE",
      run_ids: [runId],
    });

    await assert.rejects(
      new EventInboxService(connection.database).accept({
        ...event,
        payload_sha256: "e".repeat(64),
      }),
      /dedupe collision/i,
    );

    const quarantinedEventId = `evt_quarantine_${suffix}`;
    const quarantined = await new EventInboxService(connection.database).accept(
      {
        ...event,
        event_id: quarantinedEventId,
        dedupe_key: `quarantine:${suffix}`,
        payload_sha256: "f".repeat(64),
        signature_verified: false,
      },
    );
    assert.deepEqual(quarantined.run_ids, []);

    const [quarantinedRow] = await connection.database
      .select({ state: eventInbox.state })
      .from(eventInbox)
      .where(eq(eventInbox.eventId, quarantinedEventId));
    assert.equal(quarantinedRow?.state, "QUARANTINED");

    const persistedEvents = await connection.database
      .select({ eventId: eventInbox.eventId })
      .from(eventInbox)
      .where(eq(eventInbox.eventId, eventId));
    const persistedRuns = await connection.database
      .select({ runId: workflowRuns.runId })
      .from(workflowRuns)
      .where(eq(workflowRuns.eventId, eventId));
    const persistedSteps = await connection.database
      .select({ stepId: workflowSteps.stepId })
      .from(workflowSteps)
      .where(eq(workflowSteps.runId, runId));

    assert.equal(persistedEvents.length, 1);
    assert.equal(persistedRuns.length, 1);
    assert.equal(persistedSteps.length, 1);

    const runQueries = new RunQueryService(connection.database);
    const filteredRuns = await runQueries.list({
      limit: 10,
      agent_id: agentId,
      owner: "platform-engineering",
      correlation_id: `correlation:${suffix}`,
      started_from: new Date(Date.now() - 60_000).toISOString(),
      started_to: new Date(Date.now() + 60_000).toISOString(),
    });
    assert.equal(filteredRuns.items.length, 1);
    assert.equal(filteredRuns.items[0]?.runId, runId);

    const redactedDetail = await runQueries.get(runId, false);
    assert.deepEqual(redactedDetail.redactedFields, [
      "run.errorDetail",
      "audit[].detail",
    ]);
    assert.equal(redactedDetail.run.errorDetail, null);

    const overview = await runQueries.overview(
      "24h",
      new Date(Date.now() + 1_000),
    );
    assert.ok(overview.totals.runs >= 1);
    assert.ok(overview.totals.active >= 1);
    assert.ok(overview.byAgent.some((agent) => agent.agentId === agentId));
    assert.ok(overview.recentRuns.some((run) => run.runId === runId));

    const actionHash = "d".repeat(64);
    const [approval] = await connection.database
      .insert(approvalRequests)
      .values({
        runId,
        actionHash,
        action: {
          connector: "synthetic",
          operation: "notify",
          target: "integration-only",
          arguments: { externalEffect: false },
          source_revision: suffix,
          policy_version: "integration-v1",
        },
        contextRevision: suffix,
        riskTier: "TIER_3_EXTERNAL_SENSITIVE",
        reason: "Verify database approval enforcement",
        expiresAt: new Date(Date.now() + 60_000),
      })
      .returning({ approvalId: approvalRequests.approvalId });

    assert.ok(approval);

    const protectedAction = {
      runId,
      approvalId: approval.approvalId,
      connector: "synthetic",
      operation: "notify",
      target: "integration-only",
      idempotencyKey: `protected:${suffix}`,
      actionHash,
      riskTier: "TIER_3_EXTERNAL_SENSITIVE" as const,
      state: "SUCCEEDED" as const,
    };

    await assert.rejects(
      connection.database.insert(actionLedger).values(protectedAction),
      (error: unknown) => databaseErrorCode(error) === "42501",
    );

    await connection.database.insert(approvalDecisions).values({
      approvalId: approval.approvalId,
      actor: "integration-approver",
      decision: "APPROVED",
    });

    await connection.database.insert(actionLedger).values(protectedAction);

    await assert.rejects(
      connection.database
        .update(workflowRuns)
        .set({ state: "COMPLETED", completedAt: new Date() })
        .where(eq(workflowRuns.runId, runId)),
      (error: unknown) => databaseErrorCode(error) === "23514",
    );

    await assert.rejects(
      connection.database
        .update(workflowSteps)
        .set({ state: "FAILED" })
        .where(eq(workflowSteps.runId, runId)),
      (error: unknown) => databaseErrorCode(error) === "55000",
    );

    const deliveryQueue = `integration.outbox.${suffix}`;
    engine = new PgBossWorkflowEngine(databaseUrl);
    await engine.start();
    let resolveDelivery: (() => void) | undefined;
    let deliveryTimeout: NodeJS.Timeout | undefined;
    const delivered = new Promise<void>((resolve, reject) => {
      resolveDelivery = resolve;
      deliveryTimeout = setTimeout(
        () => reject(new Error("Timed out waiting for the pg-boss delivery")),
        10_000,
      );
    });
    await engine.register<{ runId: string }>(deliveryQueue, async (payload) => {
      if (payload.runId === runId) {
        if (deliveryTimeout) {
          clearTimeout(deliveryTimeout);
        }
        resolveDelivery?.();
      }
    });

    const [deliveryOutbox] = await connection.database
      .insert(outboxEvents)
      .values({
        eventType: deliveryQueue,
        aggregateType: "integration_test",
        aggregateId: runId,
        payload: { runId },
      })
      .returning({ outboxId: outboxEvents.outboxId });
    assert.ok(deliveryOutbox);

    await new OutboxDispatcher(connection.database, engine).dispatchBatch(100);
    await delivered;

    const [published] = await connection.database
      .select({ publishedAt: outboxEvents.publishedAt })
      .from(outboxEvents)
      .where(eq(outboxEvents.outboxId, deliveryOutbox.outboxId))
      .limit(1);
    assert.ok(published?.publishedAt);

    console.log(
      "Integration passed: durable ingestion, guards, outbox, and pg-boss delivery verified.",
    );
  } finally {
    await engine?.stop();
    await connection.pool.end();
  }
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
