import type { CanonicalEvent, EventAcceptance } from "@f4w/contracts";
import {
  agentDefinitions,
  agentVersions,
  auditEvents,
  eventInbox,
  outboxEvents,
  triggerSubscriptions,
  workflowRuns,
  workflowSteps,
  type Database,
} from "@f4w/db";
import { and, eq, gt, isNull, or } from "drizzle-orm";

export class EventConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EventConflictError";
  }
}

export class EventInboxService {
  constructor(private readonly database: Database) {}

  async accept(event: CanonicalEvent): Promise<EventAcceptance> {
    return this.database.transaction(async (transaction) => {
      const inserted = await transaction
        .insert(eventInbox)
        .values({
          eventId: event.event_id,
          eventType: event.event_type,
          occurredAt: new Date(event.occurred_at),
          receivedAt: new Date(event.received_at),
          source: event.source,
          sourceAccount: event.source_account,
          sourceObjectId: event.source_object_id,
          dedupeKey: event.dedupe_key,
          correlationId: event.correlation_id,
          schemaVersion: event.schema_version,
          payloadRef: event.payload_ref,
          payloadSha256: event.payload_sha256,
          sensitivity: event.sensitivity,
          signatureVerified: event.signature_verified,
          traceId: event.trace_id,
          state: event.signature_verified ? "RECEIVED" : "QUARANTINED",
          acceptedEnvelope: event,
        })
        .onConflictDoNothing()
        .returning({ eventId: eventInbox.eventId });

      if (inserted.length === 0) {
        const [existing] = await transaction
          .select({
            eventId: eventInbox.eventId,
            payloadSha256: eventInbox.payloadSha256,
          })
          .from(eventInbox)
          .where(
            and(
              eq(eventInbox.source, event.source),
              eq(eventInbox.dedupeKey, event.dedupe_key),
            ),
          )
          .limit(1);

        if (!existing) {
          throw new EventConflictError(
            `Event id collision for ${event.event_id}; the dedupe identity does not match`,
          );
        }

        if (existing.payloadSha256 !== event.payload_sha256) {
          throw new EventConflictError(
            `Dedupe collision for ${event.source}/${event.dedupe_key}; payload hash changed`,
          );
        }

        const existingRuns = await transaction
          .select({ runId: workflowRuns.runId })
          .from(workflowRuns)
          .where(eq(workflowRuns.eventId, existing.eventId));

        return {
          event_id: existing.eventId,
          disposition: "DUPLICATE",
          run_ids: existingRuns.map(({ runId }) => runId),
        };
      }

      if (!event.signature_verified) {
        await transaction.insert(auditEvents).values({
          actor: "runtime:event-inbox",
          action: "event.quarantined",
          target: event.event_id,
          environment: process.env.DEPLOYMENT_ENV ?? "local",
          detail: { reason: "signature_not_verified", source: event.source },
          evidenceHash: event.payload_sha256,
          traceId: event.trace_id,
        });

        await transaction.insert(outboxEvents).values({
          eventType: "event.quarantined",
          aggregateType: "event_inbox",
          aggregateId: event.event_id,
          payload: {
            eventId: event.event_id,
            reason: "signature_not_verified",
          },
        });

        return {
          event_id: event.event_id,
          disposition: "ACCEPTED",
          run_ids: [],
        };
      }

      const now = new Date();
      const subscriptions = await transaction
        .select({
          agentVersionId: agentVersions.agentVersionId,
          riskTier: agentDefinitions.riskTier,
        })
        .from(triggerSubscriptions)
        .innerJoin(
          agentVersions,
          eq(triggerSubscriptions.agentVersionId, agentVersions.agentVersionId),
        )
        .innerJoin(
          agentDefinitions,
          eq(agentVersions.agentId, agentDefinitions.agentId),
        )
        .where(
          and(
            eq(triggerSubscriptions.active, true),
            eq(agentVersions.status, "ACTIVE"),
            eq(agentDefinitions.active, true),
            eq(triggerSubscriptions.eventType, event.event_type),
            or(
              isNull(triggerSubscriptions.source),
              eq(triggerSubscriptions.source, event.source),
            ),
            or(
              isNull(triggerSubscriptions.expiresAt),
              gt(triggerSubscriptions.expiresAt, now),
            ),
          ),
        );

      const runIds: string[] = [];
      for (const subscription of subscriptions) {
        const [run] = await transaction
          .insert(workflowRuns)
          .values({
            eventId: event.event_id,
            agentVersionId: subscription.agentVersionId,
            riskTier: subscription.riskTier,
            correlationId: event.correlation_id,
          })
          .onConflictDoNothing()
          .returning({ runId: workflowRuns.runId });

        if (!run) {
          continue;
        }

        runIds.push(run.runId);

        await transaction.insert(workflowSteps).values({
          runId: run.runId,
          sequence: 0,
          stepType: "EVENT_ACCEPTED",
          state: "SUCCEEDED",
          inputHash: event.payload_sha256,
          actor: "runtime:event-inbox",
        });

        await transaction.insert(auditEvents).values({
          runId: run.runId,
          actor: "runtime:event-inbox",
          action: "workflow.run.created",
          target: run.runId,
          environment: process.env.DEPLOYMENT_ENV ?? "local",
          detail: {
            eventId: event.event_id,
            agentVersionId: subscription.agentVersionId,
          },
          evidenceHash: event.payload_sha256,
          traceId: event.trace_id,
        });

        await transaction.insert(outboxEvents).values({
          eventType: "workflow.run.created",
          aggregateType: "workflow_run",
          aggregateId: run.runId,
          payload: {
            runId: run.runId,
            eventId: event.event_id,
            agentVersionId: subscription.agentVersionId,
          },
        });
      }

      await transaction
        .update(eventInbox)
        .set({ state: "CONSUMED" })
        .where(eq(eventInbox.eventId, event.event_id));

      return {
        event_id: event.event_id,
        disposition: "ACCEPTED",
        run_ids: runIds,
      };
    });
  }
}
