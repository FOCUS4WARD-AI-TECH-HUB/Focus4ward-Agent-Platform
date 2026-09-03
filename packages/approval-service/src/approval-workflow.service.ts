import { randomUUID } from "node:crypto";
import { APPROVAL_DECISIONS } from "@f4w/contracts";
import {
  approvalDecisions,
  approvalRequests,
  outboxEvents,
  type Database,
} from "@f4w/db";
import { and, eq, inArray, type SQL } from "drizzle-orm";
import { z } from "zod";
import { ApprovalRequestService } from "./approval-request.service";

export const ApprovalDecisionSchema = z.object({
  approvalId: z.uuid(),
  actor: z.string().min(1).max(255),
  decision: z.enum(APPROVAL_DECISIONS),
  comment: z.string().max(2000).optional(),
  editedOutputRef: z.string().max(255).optional(),
});

export type ApprovalDecisionInput = z.infer<typeof ApprovalDecisionSchema>;

export class ApprovalAlreadyDecidedError extends Error {
  constructor(approvalId: string) {
    super(`Approval request ${approvalId} has already been decided`);
    this.name = "ApprovalAlreadyDecidedError";
  }
}

export class ApprovalExpiredError extends Error {
  constructor(approvalId: string) {
    super(`Approval request ${approvalId} has expired`);
    this.name = "ApprovalExpiredError";
  }
}

export class ApprovalNotFoundError extends Error {
  constructor(approvalId: string) {
    super(`Approval request ${approvalId} does not exist`);
    this.name = "ApprovalNotFoundError";
  }
}

export class ApprovalWorkflowService {
  private readonly requests: ApprovalRequestService;

  constructor(private readonly db: Database) {
    this.requests = new ApprovalRequestService(db);
  }

  /**
   * Submit an approval decision. Enforces that a request exists, has not
   * expired, and has not already been decided — approval_decision_record
   * has a unique index on approval_id, so this also protects the insert.
   */
  async submitDecision(input: ApprovalDecisionInput): Promise<void> {
    const validated = ApprovalDecisionSchema.parse(input);

    const request = await this.requests.getRequest(validated.approvalId);
    if (!request) {
      throw new ApprovalNotFoundError(validated.approvalId);
    }

    if (new Date() > request.expiresAt) {
      throw new ApprovalExpiredError(validated.approvalId);
    }

    const existingDecision = await this.getDecision(validated.approvalId);
    if (existingDecision) {
      throw new ApprovalAlreadyDecidedError(validated.approvalId);
    }

    await this.db.transaction(async (transaction) => {
      await transaction.insert(approvalDecisions).values({
        decisionId: randomUUID(),
        approvalId: validated.approvalId,
        actor: validated.actor,
        decision: validated.decision,
        comment: validated.comment,
        editedOutputRef: validated.editedOutputRef,
      });

      // Lets whichever worker is holding the run at WAITING_FOR_APPROVAL
      // resume it, without approval-service depending on the workflow
      // engine directly — see OutboxDispatcher.
      await transaction.insert(outboxEvents).values({
        eventType: "workflow.run.decided",
        aggregateType: "workflow_run",
        aggregateId: request.runId,
        payload: {
          runId: request.runId,
          approvalId: validated.approvalId,
          decision: validated.decision,
        },
      });
    });
  }

  async getDecision(approvalId: string) {
    const [decision] = await this.db
      .select()
      .from(approvalDecisions)
      .where(eq(approvalDecisions.approvalId, approvalId))
      .limit(1);

    return decision;
  }

  async escalateRequest(
    approvalId: string,
    newRequiredRole: string,
    extendByMs = 24 * 60 * 60 * 1000,
  ): Promise<void> {
    await this.db
      .update(approvalRequests)
      .set({
        requiredRole: newRequiredRole,
        expiresAt: new Date(Date.now() + extendByMs),
      })
      .where(eq(approvalRequests.approvalId, approvalId));
  }

  async batchApprove(
    approvalIds: string[],
    actor: string,
    comment?: string,
  ): Promise<{ succeeded: string[]; failed: { approvalId: string; error: string }[] }> {
    const succeeded: string[] = [];
    const failed: { approvalId: string; error: string }[] = [];

    for (const approvalId of approvalIds) {
      try {
        await this.submitDecision({ approvalId, actor, decision: "APPROVED", comment });
        succeeded.push(approvalId);
      } catch (error) {
        failed.push({
          approvalId,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    return { succeeded, failed };
  }

  async getWorkflowStats(runId?: string) {
    const stats = await this.requests.getStats(runId);

    const conditions: SQL[] = [];
    if (runId) {
      const requestRows = await this.db
        .select({ approvalId: approvalRequests.approvalId })
        .from(approvalRequests)
        .where(eq(approvalRequests.runId, runId));

      const requestIds = requestRows.map((row) => row.approvalId);
      conditions.push(
        requestIds.length > 0
          ? inArray(approvalDecisions.approvalId, requestIds)
          : eq(approvalDecisions.approvalId, "00000000-0000-0000-0000-000000000000"),
      );
    }

    const decisions = await this.db
      .select()
      .from(approvalDecisions)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    const decisionBreakdown = decisions.reduce<Record<string, number>>(
      (acc, decision) => {
        acc[decision.decision] = (acc[decision.decision] ?? 0) + 1;
        return acc;
      },
      {},
    );

    return { ...stats, decisionBreakdown };
  }
}
