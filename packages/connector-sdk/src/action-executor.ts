import { Connector, ConnectorAction, ConnectorConfig, ConnectorResult } from "./connector.interface";
import { IdempotencyHandler } from "./idempotency-handler";
import { RetryPolicy, RetryPolicyConfig } from "./retry-policy";

declare const setTimeout: (callback: () => void, ms: number) => number;

export class ActionExecutor {
  private idempotencyHandler: IdempotencyHandler;
  private retryPolicy: RetryPolicy;

  constructor() {
    this.idempotencyHandler = new IdempotencyHandler();
    this.retryPolicy = new RetryPolicy();
  }

  /**
   * Execute an action with idempotency and retry logic
   */
  async executeWithGuarantees(
    connector: Connector,
    action: ConnectorAction,
    config: ConnectorConfig
  ): Promise<ConnectorResult> {
    // Check idempotency
    if (connector.isIdempotent()) {
      const existingResult = await this.idempotencyHandler.checkIdempotency(
        action.connector,
        action.operation,
        action.idempotencyKey
      );

      if (existingResult) {
        return existingResult;
      }
    }

    // Execute with retry logic
    const result = await this.executeWithRetry(connector, action, config);

    // Store result for idempotency
    if (connector.isIdempotent()) {
      await this.idempotencyHandler.storeResult(
        action.connector,
        action.operation,
        action.idempotencyKey,
        result
      );
    }

    return result;
  }

  /**
   * Execute action with retry logic
   */
  private async executeWithRetry(
    connector: Connector,
    action: ConnectorAction,
    config: ConnectorConfig
  ): Promise<ConnectorResult> {
    const retryPolicy = connector.getRetryPolicy();
    let lastError: Error | undefined;

    for (let attempt = 1; attempt <= retryPolicy.maxAttempts; attempt++) {
      try {
        const startTime = Date.now();
        const result = await connector.executeAction(action, config);
        
        return {
          ...result,
          executionTime: Date.now() - startTime,
        };
      } catch (error) {
        lastError = error as Error;
        
        if (attempt === retryPolicy.maxAttempts) {
          break;
        }

        // Wait before retry
        await this.delay(retryPolicy.backoffMs * attempt);
      }
    }

    return {
      success: false,
      error: lastError?.message || "Action failed after retries",
      executionTime: 0,
    };
  }

  /**
   * Execute multiple actions in parallel
   */
  async executeBatch(
    actions: Array<{ connector: Connector; action: ConnectorAction; config: ConnectorConfig }>
  ): Promise<ConnectorResult[]> {
    const promises = actions.map(({ connector, action, config }) =>
      this.executeWithGuarantees(connector, action, config)
    );

    return Promise.all(promises);
  }

  /**
   * Execute actions sequentially with dependencies
   */
  async executeSequential(
    actions: Array<{ connector: Connector; action: ConnectorAction; config: ConnectorConfig }>
  ): Promise<ConnectorResult[]> {
    const results: ConnectorResult[] = [];

    for (const { connector, action, config } of actions) {
      const result = await this.executeWithGuarantees(connector, action, config);
      results.push(result);

      // Stop if a critical action fails
      if (!result.success && this.isCriticalAction(action)) {
        break;
      }
    }

    return results;
  }

  /**
   * Determine if an action is critical (should stop sequence on failure)
   */
  private isCriticalAction(action: ConnectorAction): boolean {
    // This would be enhanced with business logic
    return action.operation.includes("critical") || action.operation.includes("delete");
  }

  /**
   * Delay helper for retry backoff
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get execution statistics
   */
  getStats(): any {
    const retryStats = this.retryPolicy.getStats();
    return {
      idempotencyCacheSize: this.idempotencyHandler.getCacheStats().cacheSize,
      retryStats: {
        totalActions: retryStats.totalActions,
        exhaustedActions: retryStats.exhaustedActions,
        averageAttempts: retryStats.averageAttempts,
      },
    };
  }
}
