import { outboxEvents, type Database } from "@f4w/db";
import { asc, eq, isNull, sql } from "drizzle-orm";
import type { WorkflowEngine } from "./workflow-engine";

export interface DispatchResult {
  published: number;
  failed: number;
}

export class OutboxDispatcher {
  constructor(
    private readonly database: Database,
    private readonly engine: WorkflowEngine,
  ) {}

  async dispatchBatch(batchSize = 25): Promise<DispatchResult> {
    if (!Number.isSafeInteger(batchSize) || batchSize < 1 || batchSize > 100) {
      throw new Error("Outbox batch size must be an integer from 1 to 100");
    }

    return this.database.transaction(async (transaction) => {
      const pending = await transaction
        .select({
          outboxId: outboxEvents.outboxId,
          eventType: outboxEvents.eventType,
          payload: outboxEvents.payload,
        })
        .from(outboxEvents)
        .where(isNull(outboxEvents.publishedAt))
        .orderBy(asc(outboxEvents.createdAt))
        .limit(batchSize)
        .for("update", { skipLocked: true });

      let published = 0;
      let failed = 0;

      for (const event of pending) {
        try {
          await this.engine.enqueue({
            name: event.eventType,
            payload: event.payload,
            singletonKey: event.outboxId,
          });

          await transaction
            .update(outboxEvents)
            .set({
              publishedAt: new Date(),
              attempts: sql`${outboxEvents.attempts} + 1`,
              lastError: null,
            })
            .where(eq(outboxEvents.outboxId, event.outboxId));
          published += 1;
        } catch (error) {
          await transaction
            .update(outboxEvents)
            .set({
              attempts: sql`${outboxEvents.attempts} + 1`,
              lastError: errorMessage(error).slice(0, 2_000),
            })
            .where(eq(outboxEvents.outboxId, event.outboxId));
          failed += 1;
        }
      }

      return { published, failed };
    });
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
