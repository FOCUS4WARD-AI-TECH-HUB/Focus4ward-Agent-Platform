import { ScheduledJob } from "./scheduler.service";

export class JobExecutor {
  private executors: Map<string, () => Promise<void>> = new Map();
  private executionHistory: Array<{
    jobId: string;
    handler: string;
    startTime: Date;
    endTime?: Date;
    success: boolean;
    error?: string;
  }> = [];

  /**
   * Register an executor function
   */
  registerExecutor(handler: string, executor: () => Promise<void>): void {
    this.executors.set(handler, executor);
  }

  /**
   * Execute a job
   */
  async executeJob(job: ScheduledJob): Promise<void> {
    const executor = this.executors.get(job.handler);
    if (!executor) {
      throw new Error(`No executor registered for handler: ${job.handler}`);
    }

    const startTime = new Date();
    let success = false;
    let error: string | undefined;

    try {
      await executor();
      success = true;
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
      throw err;
    } finally {
      this.executionHistory.push({
        jobId: job.jobId,
        handler: job.handler,
        startTime,
        endTime: new Date(),
        success,
        error,
      });
    }
  }

  /**
   * Execute a job by handler name
   */
  async executeByHandler(handler: string): Promise<void> {
    const executor = this.executors.get(handler);
    if (!executor) {
      throw new Error(`No executor registered for handler: ${handler}`);
    }

    await executor();
  }

  /**
   * Get execution history
   */
  getExecutionHistory(filters?: {
    jobId?: string;
    handler?: string;
    since?: Date;
    limit?: number;
  }): Array<{
    jobId: string;
    handler: string;
    startTime: Date;
    endTime?: Date;
    success: boolean;
    error?: string;
  }> {
    let filtered = [...this.executionHistory];

    if (filters?.jobId) {
      filtered = filtered.filter(h => h.jobId === filters.jobId);
    }

    if (filters?.handler) {
      filtered = filtered.filter(h => h.handler === filters.handler);
    }

    if (filters?.since) {
      filtered = filtered.filter(h => h.startTime >= filters.since!);
    }

    if (filters?.limit) {
      filtered = filtered.slice(-filters.limit);
    }

    return filtered;
  }

  /**
   * Get execution statistics
   */
  getStats(): {
    totalExecutions: number;
    successfulExecutions: number;
    failedExecutions: number;
    successRate: number;
    executionsByHandler: Record<string, number>;
    averageExecutionTime: number;
  } {
    const totalExecutions = this.executionHistory.length;
    const successfulExecutions = this.executionHistory.filter(h => h.success).length;
    const failedExecutions = totalExecutions - successfulExecutions;
    const successRate = totalExecutions > 0 ? successfulExecutions / totalExecutions : 0;

    const executionsByHandler: Record<string, number> = {};
    let totalExecutionTime = 0;

    for (const history of this.executionHistory) {
      executionsByHandler[history.handler] = (executionsByHandler[history.handler] || 0) + 1;
      if (history.endTime) {
        totalExecutionTime += history.endTime.getTime() - history.startTime.getTime();
      }
    }

    const averageExecutionTime = totalExecutions > 0 ? totalExecutionTime / totalExecutions : 0;

    return {
      totalExecutions,
      successfulExecutions,
      failedExecutions,
      successRate,
      executionsByHandler,
      averageExecutionTime,
    };
  }

  /**
   * Clear execution history
   */
  clearHistory(): void {
    this.executionHistory = [];
  }

  /**
   * Register built-in executors
   */
  registerBuiltInExecutors(): void {
    // Health check executor
    this.registerExecutor("healthCheck", async () => {
      console.log("Running health check...");
      // In production, this would check system health
      console.log("Health check completed");
    });

    // Metrics collection executor
    this.registerExecutor("metricsCollection", async () => {
      console.log("Collecting metrics...");
      // In production, this would collect system metrics
      console.log("Metrics collection completed");
    });

    // Approval queue cleanup executor
    this.registerExecutor("approvalQueueCleanup", async () => {
      console.log("Cleaning up approval queue...");
      // In production, this would clean up expired approvals
      console.log("Approval queue cleanup completed");
    });

    // Daily brief generation executor
    this.registerExecutor("dailyBriefGeneration", async () => {
      console.log("Generating daily briefs...");
      // In production, this would generate daily briefs
      console.log("Daily brief generation completed");
    });
  }

  /**
   * Get all registered executors
   */
  getExecutors(): Map<string, () => Promise<void>> {
    return this.executors;
  }
}
