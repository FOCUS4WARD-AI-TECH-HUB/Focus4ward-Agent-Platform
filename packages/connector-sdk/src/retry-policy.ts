import { z } from "zod";

export const RetryPolicySchema = z.object({
  maxAttempts: z.number().int().positive().default(3),
  backoffMs: z.number().int().positive().default(1000),
  backoffMultiplier: z.number().positive().default(2),
  jitter: z.boolean().default(true),
  retryableErrors: z.array(z.string()).default([
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ECONNRESET",
    "RATE_LIMIT_EXCEEDED",
    "TEMPORARY_FAILURE",
  ]),
});

export type RetryPolicyConfig = z.infer<typeof RetryPolicySchema>;

export class RetryPolicy {
  private policy: RetryPolicyConfig;
  private attemptCounts: Map<string, number> = new Map();

  constructor(policy?: Partial<RetryPolicyConfig>) {
    this.policy = RetryPolicySchema.parse(policy || {});
  }

  /**
   * Get retry policy for an action
   */
  getPolicy(actionId: string): RetryPolicyConfig {
    return this.policy;
  }

  /**
   * Increment attempt count for an action
   */
  incrementAttempt(actionId: string): number {
    const current = this.attemptCounts.get(actionId) || 0;
    const next = current + 1;
    this.attemptCounts.set(actionId, next);
    return next;
  }

  /**
   * Reset attempt count for an action
   */
  resetAttempts(actionId: string): void {
    this.attemptCounts.delete(actionId);
  }

  /**
   * Calculate backoff delay for an attempt
   */
  calculateBackoff(attempt: number): number {
    let delay = this.policy.backoffMs * Math.pow(this.policy.backoffMultiplier, attempt - 1);

    if (this.policy.jitter) {
      // Add jitter: ±25% of the delay
      const jitter = delay * 0.5 * (Math.random() * 2 - 1);
      delay += jitter;
    }

    return Math.max(delay, 0);
  }

  /**
   * Check if an error is retryable
   */
  isRetryableError(error: Error): boolean {
    return this.policy.retryableErrors.some(
      retryableError => error.message.includes(retryableError)
    );
  }

  /**
   * Check if retry attempts are exhausted
   */
  isExhausted(actionId: string): boolean {
    const attempts = this.attemptCounts.get(actionId) || 0;
    return attempts >= this.policy.maxAttempts;
  }

  /**
   * Should retry based on error and attempt count
   */
  shouldRetry(actionId: string, error: Error): boolean {
    if (this.isExhausted(actionId)) {
      return false;
    }

    return this.isRetryableError(error);
  }

  /**
   * Get attempt count for an action
   */
  getAttemptCount(actionId: string): number {
    return this.attemptCounts.get(actionId) || 0;
  }

  /**
   * Get retry statistics
   */
  getStats(): {
    totalActions: number;
    exhaustedActions: number;
    averageAttempts: number;
  } {
    const totalActions = this.attemptCounts.size;
    let exhaustedActions = 0;
    let totalAttempts = 0;

    for (const attempts of this.attemptCounts.values()) {
      if (attempts >= this.policy.maxAttempts) {
        exhaustedActions++;
      }
      totalAttempts += attempts;
    }

    return {
      totalActions,
      exhaustedActions,
      averageAttempts: totalActions > 0 ? totalAttempts / totalActions : 0,
    };
  }

  /**
   * Clear all retry state
   */
  clearStats(): void {
    this.attemptCounts.clear();
  }
}
