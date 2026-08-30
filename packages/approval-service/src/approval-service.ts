import type { Database } from "@f4w/db";
import {
  type ApprovalDecisionInput,
  ApprovalWorkflowService,
} from "./approval-workflow.service";
import {
  type ApprovalRequestInput,
  ApprovalRequestService,
} from "./approval-request.service";
import { ApprovalNotificationService } from "./approval-notification.service";

export class ApprovalService {
  readonly requests: ApprovalRequestService;
  readonly workflow: ApprovalWorkflowService;
  readonly notifications: ApprovalNotificationService;

  constructor(db: Database) {
    this.requests = new ApprovalRequestService(db);
    this.workflow = new ApprovalWorkflowService(db);
    this.notifications = new ApprovalNotificationService();
  }

  /**
   * Create an approval request and notify whoever is required to decide it.
   */
  async createRequestWithNotification(
    requestInput: ApprovalRequestInput,
    notificationChannels: Array<"email" | "slack" | "webhook" | "in_app"> = ["in_app"],
  ): Promise<string> {
    const approvalId = await this.requests.createRequest(requestInput);

    for (const channel of notificationChannels) {
      try {
        const notification = this.notifications.generateApprovalNotification(
          approvalId,
          "created",
          requestInput,
        );
        notification.channel = channel;
        await this.notifications.sendNotification(notification);
      } catch (error) {
        console.error(`Failed to send ${channel} notification:`, error);
      }
    }

    return approvalId;
  }

  /**
   * Submit a decision and notify whoever requested it.
   */
  async submitDecisionWithNotification(
    decisionInput: ApprovalDecisionInput,
    notificationChannels: Array<"email" | "slack" | "webhook" | "in_app"> = ["in_app"],
  ): Promise<void> {
    await this.workflow.submitDecision(decisionInput);

    const eventType =
      decisionInput.decision === "APPROVED" ? "approved" : "rejected";

    for (const channel of notificationChannels) {
      try {
        const notification = this.notifications.generateApprovalNotification(
          decisionInput.approvalId,
          eventType,
          decisionInput,
        );
        notification.channel = channel;
        await this.notifications.sendNotification(notification);
      } catch (error) {
        console.error(`Failed to send ${channel} notification:`, error);
      }
    }
  }

  async getApprovalStatus(approvalId: string) {
    const request = await this.requests.getRequest(approvalId);
    const decision = await this.workflow.getDecision(approvalId);
    const isExpired = await this.requests.isExpired(approvalId);

    return {
      request,
      decision,
      isExpired,
      status: this.determineStatus(request, decision, isExpired),
    };
  }

  private determineStatus(
    request: unknown,
    decision: { decision: string } | undefined,
    isExpired: boolean,
  ): string {
    if (!request) {
      return "NOT_FOUND";
    }
    if (isExpired && !decision) {
      return "EXPIRED";
    }
    if (!decision) {
      return "PENDING";
    }
    return decision.decision;
  }
}
