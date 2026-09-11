import { randomUUID } from "node:crypto";
import { auditEvents, type Database } from "@f4w/db";
import { and, count, desc, eq, gte, lte, type SQL } from "drizzle-orm";
import { z } from "zod";

/**
 * Common audit action names. Not enforced — audit_event.action is a free
 * text column so unlisted actions (connector-specific, future agents) are
 * still accepted — but consumers get autocomplete for the well-known set.
 */
export const KNOWN_AUDIT_ACTIONS = [
  "agent_registered",
  "agent_activated",
  "agent_deactivated",
  "agent_version_created",
  "agent_version_activated",
  "event_ingested",
  "workflow_started",
  "workflow_completed",
  "workflow_failed",
  "approval_requested",
  "approval_granted",
  "approval_denied",
  "policy_violation",
  "policy_enforced",
  "connector_action_executed",
  "system_error",
  "user_action",
] as const;

const AuditLogInputSchema = z.object({
  runId: z.uuid().optional(),
  actor: z.string().min(1).max(255),
  action: z.string().min(1).max(255),
  target: z.string().max(255).optional(),
  environment: z.string().min(1).max(255),
  detail: z.record(z.string(), z.unknown()).optional(),
  evidenceHash: z.string().regex(/^[a-f0-9]{64}$/).optional(),
  traceId: z.string().optional(),
});

export type AuditLogInput = z.infer<typeof AuditLogInputSchema>;

export class AuditService {
  constructor(private readonly db: Database) {}

  async createLog(input: AuditLogInput): Promise<string> {
    const validated = AuditLogInputSchema.parse(input);

    const [log] = await this.db
      .insert(auditEvents)
      .values({
        auditId: randomUUID(),
        runId: validated.runId,
        actor: validated.actor,
        action: validated.action,
        target: validated.target,
        environment: validated.environment,
        detail: validated.detail,
        evidenceHash: validated.evidenceHash,
        traceId: validated.traceId,
      })
      .returning();

    if (!log) {
      throw new Error("Insert into audit_event did not return a row");
    }

    return log.auditId;
  }

  async getLogs(filters?: {
    runId?: string;
    actor?: string;
    action?: string;
    since?: Date;
    until?: Date;
    limit?: number;
  }) {
    const conditions: SQL[] = [];

    if (filters?.runId) {
      conditions.push(eq(auditEvents.runId, filters.runId));
    }
    if (filters?.actor) {
      conditions.push(eq(auditEvents.actor, filters.actor));
    }
    if (filters?.action) {
      conditions.push(eq(auditEvents.action, filters.action));
    }
    if (filters?.since) {
      conditions.push(gte(auditEvents.occurredAt, filters.since));
    }
    if (filters?.until) {
      conditions.push(lte(auditEvents.occurredAt, filters.until));
    }

    return this.db
      .select()
      .from(auditEvents)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(auditEvents.occurredAt))
      .limit(filters?.limit ?? 100);
  }

  async getRunHistory(runId: string, limit?: number) {
    return this.getLogs({ runId, limit });
  }

  async getActorHistory(actor: string, limit?: number) {
    return this.getLogs({ actor, limit });
  }

  async getStats(filters?: { action?: string; actor?: string; since?: Date }) {
    const conditions: SQL[] = [];
    if (filters?.action) {
      conditions.push(eq(auditEvents.action, filters.action));
    }
    if (filters?.actor) {
      conditions.push(eq(auditEvents.actor, filters.actor));
    }
    if (filters?.since) {
      conditions.push(gte(auditEvents.occurredAt, filters.since));
    }
    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [byAction, byActor, [total]] = await Promise.all([
      this.db
        .select({ action: auditEvents.action, count: count(auditEvents.auditId) })
        .from(auditEvents)
        .where(where)
        .groupBy(auditEvents.action),
      this.db
        .select({ actor: auditEvents.actor, count: count(auditEvents.auditId) })
        .from(auditEvents)
        .where(where)
        .groupBy(auditEvents.actor),
      this.db
        .select({ count: count(auditEvents.auditId) })
        .from(auditEvents)
        .where(where),
    ]);

    return {
      totalLogs: total?.count ?? 0,
      logsByAction: Object.fromEntries(byAction.map((row) => [row.action, row.count])),
      logsByActor: Object.fromEntries(byActor.map((row) => [row.actor, row.count])),
    };
  }

  validateLog(log: unknown): { valid: boolean; errors: string[] } {
    try {
      AuditLogInputSchema.parse(log);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }
}
