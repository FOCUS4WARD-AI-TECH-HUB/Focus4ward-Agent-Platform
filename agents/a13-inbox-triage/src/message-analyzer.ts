import { Message, InboxTriageAgentDefinition, MessageSchema } from "./inbox-triage-agent";
import { z } from "zod";

export class MessageAnalyzer {
  /**
   * Analyze message content and extract features
   */
  analyzeMessage(message: Message): {
    features: MessageFeatures;
    sentiment: "positive" | "neutral" | "negative";
    urgency: "high" | "medium" | "low";
    complexity: "simple" | "moderate" | "complex";
  } {
    const features = this.extractFeatures(message);
    const sentiment = this.analyzeSentiment(message);
    const urgency = this.analyzeUrgency(message, features);
    const complexity = this.analyzeComplexity(message, features);

    return {
      features,
      sentiment,
      urgency,
      complexity,
    };
  }

  /**
   * Extract features from message
   */
  private extractFeatures(message: Message): MessageFeatures {
    const subject = message.subject.toLowerCase();
    const body = message.body.toLowerCase();

    return {
      hasUrgentKeywords: this.hasUrgentKeywords(subject, body),
      hasHighPriorityKeywords: this.hasHighPriorityKeywords(subject, body),
      hasSpamIndicators: this.hasSpamIndicators(message),
      hasQuestion: this.hasQuestion(body),
      hasAttachment: message.metadata?.hasAttachment === true,
      messageLength: message.body.length,
      wordCount: message.body.split(/\s+/).length,
      senderFrequency: this.getSenderFrequency(message.sender),
      timeSinceReceipt: Date.now() - message.timestamp.getTime(),
    };
  }

  /**
   * Check for urgent keywords
   */
  private hasUrgentKeywords(subject: string, body: string): boolean {
    const urgentKeywords = ["urgent", "emergency", "critical", "asap", "immediately", "help"];
    const text = `${subject} ${body}`;
    return urgentKeywords.some(keyword => text.includes(keyword));
  }

  /**
   * Check for high priority keywords
   */
  private hasHighPriorityKeywords(subject: string, body: string): boolean {
    const highPriorityKeywords = ["important", "priority", "attention", "deadline", "time-sensitive"];
    const text = `${subject} ${body}`;
    return highPriorityKeywords.some(keyword => text.includes(keyword));
  }

  /**
   * Check for spam indicators
   */
  private hasSpamIndicators(message: Message): boolean {
    const spamIndicators = [
      "winner", "congratulations", "free", "money", "urgent action required",
      "click here", "limited time", "act now", "amazing", "incredible"
    ];
    const text = `${message.subject} ${message.body}`.toLowerCase();
    
    return spamIndicators.some(indicator => text.includes(indicator)) ||
           message.subject.includes("!!!") ||
           message.subject.length > 100;
  }

  /**
   * Check if message contains a question
   */
  private hasQuestion(body: string): boolean {
    return body.includes("?") || 
           body.toLowerCase().startsWith("can ") ||
           body.toLowerCase().startsWith("would ") ||
           body.toLowerCase().startsWith("should ");
  }

  /**
   * Get sender frequency (mock implementation)
   */
  private getSenderFrequency(sender: string): "frequent" | "occasional" | "new" {
    // In production, this would query the database
    return "occasional";
  }

  /**
   * Analyze sentiment of message
   */
  private analyzeSentiment(message: Message): "positive" | "neutral" | "negative" {
    const text = `${message.subject} ${message.body}`.toLowerCase();
    
    const positiveWords = ["thank", "thanks", "great", "good", "excellent", "appreciate", "love"];
    const negativeWords = ["bad", "terrible", "awful", "hate", "angry", "frustrated", "disappointed"];

    const positiveCount = positiveWords.filter(word => text.includes(word)).length;
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;

    if (positiveCount > negativeCount) return "positive";
    if (negativeCount > positiveCount) return "negative";
    return "neutral";
  }

  /**
   * Analyze urgency of message
   */
  private analyzeUrgency(message: Message, features: MessageFeatures): "high" | "medium" | "low" {
    if (features.hasUrgentKeywords) return "high";
    if (features.hasHighPriorityKeywords) return "medium";
    if (features.timeSinceReceipt < 3600000) return "medium"; // Less than 1 hour
    return "low";
  }

  /**
   * Analyze complexity of message
   */
  private analyzeComplexity(message: Message, features: MessageFeatures): "simple" | "moderate" | "complex" {
    if (features.wordCount < 50) return "simple";
    if (features.wordCount < 200) return "moderate";
    return "complex";
  }

  /**
   * Validate message format
   */
  validateMessage(message: unknown): { valid: boolean; errors: string[] } {
    try {
      MessageSchema.parse(message);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }
}

interface MessageFeatures {
  hasUrgentKeywords: boolean;
  hasHighPriorityKeywords: boolean;
  hasSpamIndicators: boolean;
  hasQuestion: boolean;
  hasAttachment: boolean;
  messageLength: number;
  wordCount: number;
  senderFrequency: "frequent" | "occasional" | "new";
  timeSinceReceipt: number;
}
