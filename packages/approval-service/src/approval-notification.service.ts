import { z } from "zod";

export const NotificationChannelSchema = z.enum(["email", "slack", "webhook", "in_app"]);
export type NotificationChannel = z.infer<typeof NotificationChannelSchema>;

export const NotificationPrioritySchema = z.enum(["low", "normal", "high", "urgent"]);
export type NotificationPriority = z.infer<typeof NotificationPrioritySchema>;

export const ApprovalNotificationSchema = z.object({
  approvalId: z.uuid(),
  channel: NotificationChannelSchema,
  priority: NotificationPrioritySchema,
  recipient: z.string().min(1),
  subject: z.string().min(1).max(255),
  message: z.string().min(1).max(2000),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type ApprovalNotification = z.infer<typeof ApprovalNotificationSchema>;

interface ApprovalEventDetails {
  riskTier?: string;
  requiredUserId?: string | null;
  requiredRole?: string | null;
  [key: string]: unknown;
}

/**
 * In-process notification dispatch. Delivery for every channel besides
 * in_app is a stub (logs only) until a real provider is selected — see
 * docs/architecture/specification-conformance.md's unresolved decision
 * gates for mailbox/webhook providers.
 */
export class ApprovalNotificationService {
  private readonly notificationQueue = new Map<NotificationChannel, ApprovalNotification[]>();
  private readonly deliveryAttempts = new Map<string, number>();
  private readonly maxDeliveryAttempts = 3;

  async sendNotification(notification: ApprovalNotification): Promise<void> {
    const validated = ApprovalNotificationSchema.parse(notification);

    const notifications = this.notificationQueue.get(validated.channel) ?? [];
    notifications.push(validated);
    this.notificationQueue.set(validated.channel, notifications);

    await this.deliverNotification(validated);
  }

  async sendBatchNotifications(notifications: ApprovalNotification[]): Promise<void> {
    for (const notification of notifications) {
      try {
        await this.sendNotification(notification);
      } catch (error) {
        console.error(
          `Failed to queue notification for ${notification.approvalId}:`,
          error,
        );
      }
    }
  }

  private async deliverNotification(notification: ApprovalNotification): Promise<void> {
    const attempts = this.deliveryAttempts.get(notification.approvalId) ?? 0;

    if (attempts >= this.maxDeliveryAttempts) {
      console.error(`Max delivery attempts reached for ${notification.approvalId}`);
      return;
    }

    try {
      switch (notification.channel) {
        case "email":
          await this.deliverEmail(notification);
          break;
        case "slack":
          await this.deliverSlack(notification);
          break;
        case "webhook":
          await this.deliverWebhook(notification);
          break;
        case "in_app":
          await this.deliverInApp(notification);
          break;
      }

      this.deliveryAttempts.delete(notification.approvalId);
    } catch (error) {
      this.deliveryAttempts.set(notification.approvalId, attempts + 1);
      throw error;
    }
  }

  private async deliverEmail(notification: ApprovalNotification): Promise<void> {
    console.log(`[EMAIL] To: ${notification.recipient}, Subject: ${notification.subject}`);
  }

  private async deliverSlack(notification: ApprovalNotification): Promise<void> {
    console.log(`[SLACK] Channel: ${notification.recipient}, Message: ${notification.message}`);
  }

  private async deliverWebhook(notification: ApprovalNotification): Promise<void> {
    console.log(`[WEBHOOK] URL: ${notification.recipient}, Payload: ${JSON.stringify(notification.metadata)}`);
  }

  private async deliverInApp(notification: ApprovalNotification): Promise<void> {
    console.log(`[IN_APP] User: ${notification.recipient}, Subject: ${notification.subject}`);
  }

  getQueueStatus(): Record<string, number> {
    const status: Record<string, number> = {};
    for (const [channel, notifications] of this.notificationQueue.entries()) {
      status[channel] = notifications.length;
    }
    return status;
  }

  clearQueue(channel: NotificationChannel): void {
    this.notificationQueue.delete(channel);
  }

  async retryFailedNotifications(): Promise<{ successful: number; failed: number }> {
    let successful = 0;
    let failed = 0;

    for (const notifications of this.notificationQueue.values()) {
      for (const notification of notifications) {
        const attempts = this.deliveryAttempts.get(notification.approvalId) ?? 0;

        if (attempts > 0 && attempts < this.maxDeliveryAttempts) {
          try {
            await this.deliverNotification(notification);
            successful++;
          } catch {
            failed++;
          }
        }
      }
    }

    return { successful, failed };
  }

  generateApprovalNotification(
    approvalId: string,
    eventType: "created" | "approved" | "rejected" | "escalated",
    details: ApprovalEventDetails,
  ): ApprovalNotification {
    const subjects: Record<typeof eventType, string> = {
      created: "New Approval Required",
      approved: "Approval Granted",
      rejected: "Approval Denied",
      escalated: "Approval Escalated",
    };

    const messages: Record<typeof eventType, string> = {
      created: `Approval request ${approvalId} requires your attention`,
      approved: `Approval request ${approvalId} has been approved`,
      rejected: `Approval request ${approvalId} has been rejected`,
      escalated: `Approval request ${approvalId} has been escalated`,
    };

    return {
      approvalId,
      channel: "in_app",
      priority: this.determinePriority(details),
      recipient: details.requiredUserId ?? details.requiredRole ?? "unassigned",
      subject: subjects[eventType],
      message: messages[eventType],
      metadata: details,
    };
  }

  private determinePriority(details: ApprovalEventDetails): NotificationPriority {
    if (details.riskTier === "TIER_4_MONEY_CONTRACT_LEGAL") {
      return "urgent";
    }
    if (details.riskTier === "TIER_3_EXTERNAL_SENSITIVE") {
      return "high";
    }
    return "normal";
  }

  validateNotificationConfig(config: unknown): { valid: boolean; errors: string[] } {
    try {
      ApprovalNotificationSchema.parse(config);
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
