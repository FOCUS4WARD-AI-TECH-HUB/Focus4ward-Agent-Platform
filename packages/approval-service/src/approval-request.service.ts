import { randomUUID } from "node:crypto";
import {
  AgentRiskTierSchema,
  hashProtectedAction,
  ProtectedActionSchema,
} from "@f4w/contracts";
import { approvalDecisions, approvalRequests, type Database } from "@f4w/db";
import { and, desc, eq, gt, isNull, type SQL } from "drizzle-orm";
import { z } from "zod";

export const ApprovalRequestSchema = z.object({
  runId: z.uuid(),
  action: ProtectedActionSchema,
  contextRevision: z.string().min(1).max(255),
  riskTier: AgentRiskTierSchema,
  reason: z.string().min(1).max(1000),
  requiredRole: z.string().min(1).max(255).optional(),
  requiredUserId: z.uuid().optional(),
  expiresAt: z.coerce.date(),
});

export type ApprovalRequestInput = z.infer<typeof ApprovalRequestSchema>;

export class ApprovalRequestService {
  constructor(private readonly db: Database) {}

  /**
   * Create an approval request, or return the existing one for the same
   * run/action pair when it has not been decided yet — the workflow engine
   * may retry a step that requests approval, and this keeps that idempotent.
   */
  async createRequest(input: ApprovalRequestInput): Promise<string> {
    const validated = ApprovalRequestSchema.parse(input);
    const actionHash = hashProtectedAction(validated.action);

    const [existing] = await this.db
      .select()
      .from(approvalRequests)
      .where(
        and(
          eq(approvalRequests.runId, validated.runId),
          eq(approvalRequests.actionHash, actionHash),
        ),
      )
      .limit(1);

    if (existing) {
      const [decision] = await this.db
        .select()
        .from(approvalDecisions)
        .where(eq(approvalDecisions.approvalId, existing.approvalId))
        .limit(1);

      if (!decision) {
        return existing.approvalId;
      }
    }

    const [request] = await this.db
      .insert(approvalRequests)
      .values({
        approvalId: randomUUID(),
        runId: validated.runId,
        actionHash,
        action: validated.action,
        contextRevision: validated.contextRevision,
        riskTier: validated.riskTier,
        reason: validated.reason,
        requiredRole: validated.requiredRole,
        requiredUserId: validated.requiredUserId,
        expiresAt: validated.expiresAt,
      })
      .returning();

    if (!request) {
      throw new Error("Insert into approval_request did not return a row");
    }

    return request.approvalId;
  }

  async getRequest(approvalId: string) {
    const [request] = await this.db
      .select()
      .from(approvalRequests)
      .where(eq(approvalRequests.approvalId, approvalId))
      .limit(1);

    return request;
  }

  /**
   * Unexpired, undecided approval requests, optionally scoped to a user or
   * role. Undecided is determined by the absence of a row in
   * approval_decision_record (at most one, per the schema's unique index).
   */
  async getPendingRequests(filters?: { userId?: string; role?: string }) {
    const now = new Date();
    const conditions: SQL[] = [
      gt(approvalRequests.expiresAt, now),
      isNull(approvalDecisions.approvalId),
    ];

    if (filters?.userId) {
      conditions.push(eq(approvalRequests.requiredUserId, filters.userId));
    }

    if (filters?.role) {
      conditions.push(eq(approvalRequests.requiredRole, filters.role));
    }

    const rows = await this.db
      .select({ request: approvalRequests })
      .from(approvalRequests)
      .leftJoin(
        approvalDecisions,
        eq(approvalRequests.approvalId, approvalDecisions.approvalId),
      )
      .where(and(...conditions))
      .orderBy(desc(approvalRequests.createdAt));

    return rows.map((row) => row.request);
  }

  async getRequestsForRun(runId: string) {
    return this.db
      .select()
      .from(approvalRequests)
      .where(eq(approvalRequests.runId, runId))
      .orderBy(desc(approvalRequests.createdAt));
  }

  async isActionApproved(runId: string, actionHash: string): Promise<boolean> {
    const [request] = await this.db
      .select()
      .from(approvalRequests)
      .where(
        and(
          eq(approvalRequests.runId, runId),
          eq(approvalRequests.actionHash, actionHash),
        ),
      )
      .limit(1);

    if (!request) return false;

    const [decision] = await this.db
      .select()
      .from(approvalDecisions)
      .where(eq(approvalDecisions.approvalId, request.approvalId))
      .limit(1);

    return decision?.decision === "APPROVED";
  }

  async isExpired(approvalId: string): Promise<boolean> {
    const request = await this.getRequest(approvalId);
    if (!request) return true;

    return new Date() > request.expiresAt;
  }

  async cancelRequest(approvalId: string): Promise<void> {
    await this.db
      .delete(approvalRequests)
      .where(eq(approvalRequests.approvalId, approvalId));
  }

  async getStats(runId?: string) {
    const conditions: SQL[] = [];
    if (runId) {
      conditions.push(eq(approvalRequests.runId, runId));
    }

    const rows = await this.db
      .select({
        approvalId: approvalRequests.approvalId,
        decisionId: approvalDecisions.decisionId,
      })
      .from(approvalRequests)
      .leftJoin(
        approvalDecisions,
        eq(approvalRequests.approvalId, approvalDecisions.approvalId),
      )
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    const decidedRequests = rows.filter((row) => row.decisionId !== null).length;

    return {
      totalRequests: rows.length,
      pendingRequests: rows.length - decidedRequests,
      decidedRequests,
    };
  }
}
