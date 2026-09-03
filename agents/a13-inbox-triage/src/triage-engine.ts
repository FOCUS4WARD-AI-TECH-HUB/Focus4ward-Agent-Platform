import { Message, TriageResult, InboxTriageAgentDefinition } from "./inbox-triage-agent";
import { MessageAnalyzer } from "./message-analyzer";

declare const crypto: {
  randomUUID: () => string;
  randomBytes: (size: number) => { toString(encoding: string): string };
};

export class TriageEngine {
  private analyzer: MessageAnalyzer;

  constructor() {
    this.analyzer = new MessageAnalyzer();
  }

  /**
   * Triage a message to determine category and routing
   */
  async triageMessage(message: Message): Promise<TriageResult> {
    const startTime = Date.now();
    const messageId = message.messageId || crypto.randomUUID();

    // Analyze the message
    const analysis = this.analyzer.analyzeMessage(message);

    // Determine category
    const category = this.determineCategory(analysis);

    // Calculate confidence
    const confidence = this.calculateConfidence(analysis, category);

    // Determine handler
    const suggestedHandler = this.determineHandler(category);

    // Determine if human review is needed
    const requiresHumanReview = this.requiresHumanReview(analysis, category);

    // Generate triage reason
    const triageReason = this.generateTriageReason(analysis, category);

    return {
      messageId,
      category,
      confidence,
      suggestedHandler,
      requiresHumanReview,
      triageReason,
      processingTime: Date.now() - startTime,
      metadata: {
        analysis,
        originalMessage: message,
      },
    };
  }

  /**
   * Determine message category based on analysis
   */
  private determineCategory(analysis: any): "urgent" | "high_priority" | "normal" | "low_priority" | "spam" {
    // Spam detection
    if (analysis.features.hasSpamIndicators) {
      return "spam";
    }

    // Urgent detection
    if (analysis.features.hasUrgentKeywords || analysis.urgency === "high") {
      return "urgent";
    }

    // High priority detection
    if (analysis.features.hasHighPriorityKeywords || analysis.urgency === "medium") {
      return "high_priority";
    }

    // Low priority detection
    if (analysis.complexity === "simple" && analysis.sentiment === "neutral") {
      return "low_priority";
    }

    // Default to normal
    return "normal";
  }

  /**
   * Calculate confidence score for triage decision
   */
  private calculateConfidence(analysis: any, category: string): number {
    let confidence = 0.5; // Base confidence

    // Increase confidence for spam detection
    if (category === "spam" && analysis.features.hasSpamIndicators) {
      confidence += 0.3;
    }

    // Increase confidence for urgent keywords
    if (category === "urgent" && analysis.features.hasUrgentKeywords) {
      confidence += 0.2;
    }

    // Increase confidence for high priority keywords
    if (category === "high_priority" && analysis.features.hasHighPriorityKeywords) {
      confidence += 0.2;
    }

    // Adjust based on message complexity
    if (analysis.complexity === "simple") {
      confidence += 0.1;
    } else if (analysis.complexity === "complex") {
      confidence -= 0.1;
    }

    return Math.min(Math.max(confidence, 0), 1);
  }

  /**
   * Determine appropriate handler for category
   */
  private determineHandler(category: string): string {
    const routingRules = InboxTriageAgentDefinition.config.routingRules;
    return routingRules[category as keyof typeof routingRules] || "support_team";
  }

  /**
   * Determine if human review is required
   */
  private requiresHumanReview(analysis: any, category: string): boolean {
    // High urgency messages always require human review
    if (category === "urgent") {
      return true;
    }

    // Complex messages require human review
    if (analysis.complexity === "complex") {
      return true;
    }

    // Negative sentiment messages may require human review
    if (analysis.sentiment === "negative") {
      return true;
    }

    // Low confidence decisions require human review
    if (analysis.confidence < 0.7) {
      return true;
    }

    return false;
  }

  /**
   * Generate human-readable triage reason
   */
  private generateTriageReason(analysis: any, category: string): string {
    const reasons: string[] = [];

    switch (category) {
      case "urgent":
        reasons.push("Message contains urgent keywords");
        break;
      case "high_priority":
        reasons.push("Message contains high priority indicators");
        break;
      case "spam":
        reasons.push("Message shows spam indicators");
        break;
      case "low_priority":
        reasons.push("Message is simple and can be handled automatically");
        break;
      case "normal":
        reasons.push("Message requires standard processing");
        break;
    }

    if (analysis.features.hasQuestion) {
      reasons.push("Message contains questions");
    }

    if (analysis.sentiment === "negative") {
      reasons.push("Message has negative sentiment");
    }

    return reasons.join("; ");
  }

  /**
   * Batch triage multiple messages
   */
  async triageBatch(messages: Message[]): Promise<TriageResult[]> {
    const results: TriageResult[] = [];

    for (const message of messages) {
      const result = await this.triageMessage(message);
      results.push(result);
    }

    return results;
  }

  /**
   * Get triage statistics
   */
  getStats(): {
    totalTriaged: number;
    categories: {
      urgent: number;
      high_priority: number;
      normal: number;
      low_priority: number;
      spam: number;
    };
    averageConfidence: number;
    humanReviewRate: number;
  } {
    return {
      totalTriaged: 0,
      categories: {
        urgent: 0,
        high_priority: 0,
        normal: 0,
        low_priority: 0,
        spam: 0,
      },
      averageConfidence: 0,
      humanReviewRate: 0,
    };
  }
}
