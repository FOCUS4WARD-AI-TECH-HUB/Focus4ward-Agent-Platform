import { z } from "zod";

declare const crypto: {
  randomUUID: () => string;
};

export const ApprovalRequestSchema = z.object({
  approvalId: z.string().uuid(),
  runId: z.string().uuid(),
  agentId: z.string(),
  requester: z.string(),
  reason: z.string(),
  createdAt: z.coerce.date(),
  expiresAt: z.coerce.date().optional(),
  status: z.enum(["pending", "approved", "rejected"]),
  approver: z.string().optional(),
  decisionAt: z.coerce.date().optional(),
  decisionReason: z.string().optional(),
});

export type ApprovalRequest = z.infer<typeof ApprovalRequestSchema>;

export class DemoApprovalService {
  private approvals: Map<string, ApprovalRequest> = new Map();

  /**
   * Create an approval request
   */
  createApproval(input: {
    runId: string;
    agentId: string;
    requester: string;
    reason: string;
    expiresAt?: Date;
  }): ApprovalRequest {
    const approval: ApprovalRequest = {
      approvalId: crypto.randomUUID(),
      runId: input.runId,
      agentId: input.agentId,
      requester: input.requester,
      reason: input.reason,
      createdAt: new Date(),
      expiresAt: input.expiresAt,
      status: "pending",
    };

    this.approvals.set(approval.approvalId, approval);
    return approval;
  }

  /**
   * Approve a request
   */
  approve(approvalId: string, approver: string, reason?: string): ApprovalRequest {
    const approval = this.approvals.get(approvalId);
    if (!approval) {
      throw new Error(`Approval ${approvalId} not found`);
    }
    if (approval.status !== "pending") {
      throw new Error(`Approval ${approvalId} is not pending`);
    }

    approval.status = "approved";
    approval.approver = approver;
    approval.decisionAt = new Date();
    approval.decisionReason = reason;

    this.approvals.set(approvalId, approval);
    return approval;
  }

  /**
   * Reject a request
   */
  reject(approvalId: string, approver: string, reason?: string): ApprovalRequest {
    const approval = this.approvals.get(approvalId);
    if (!approval) {
      throw new Error(`Approval ${approvalId} not found`);
    }
    if (approval.status !== "pending") {
      throw new Error(`Approval ${approvalId} is not pending`);
    }

    approval.status = "rejected";
    approval.approver = approver;
    approval.decisionAt = new Date();
    approval.decisionReason = reason;

    this.approvals.set(approvalId, approval);
    return approval;
  }

  /**
   * Get approval by ID
   */
  getApproval(approvalId: string): ApprovalRequest | undefined {
    return this.approvals.get(approvalId);
  }

  /**
   * Get pending approvals
   */
  getPendingApprovals(): ApprovalRequest[] {
    return Array.from(this.approvals.values()).filter(
      (a) => a.status === "pending"
    );
  }

  /**
   * Get approvals by run ID
   */
  getApprovalsByRun(runId: string): ApprovalRequest[] {
    return Array.from(this.approvals.values()).filter(
      (a) => a.runId === runId
    );
  }
}
