import { z } from "zod";

export const ScheduledJobSchema = z.object({
  jobId: z.string().uuid(),
  name: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  schedule: z.object({
    type: z.enum(["cron", "interval", "once"]),
    expression: z.string().min(1), // cron expression or interval duration
    timezone: z.string().optional(),
  }),
  handler: z.string().min(1), // handler function name
  enabled: z.boolean().default(true),
  lastRun: z.coerce.date().optional(),
  nextRun: z.coerce.date().optional(),
  runCount: z.number().int().nonnegative().default(0),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type ScheduledJob = z.infer<typeof ScheduledJobSchema>;

export class SchedulerService {
  private jobs: Map<string, ScheduledJob> = new Map();
  private jobExecutors: Map<string, () => Promise<void>> = new Map();
  private timers: Map<string, NodeJS.Timeout> = new Map();
  private running: boolean = false;

  /**
   * Register a job executor function
   */
  registerExecutor(jobName: string, executor: () => Promise<void>): void {
    this.jobExecutors.set(jobName, executor);
  }

  /**
   * Schedule a new job
   */
  scheduleJob(job: ScheduledJob): void {
    const validated = ScheduledJobSchema.parse(job);
    this.jobs.set(validated.jobId, validated);

    if (validated.enabled) {
      this.scheduleJobExecution(validated);
    }
  }

  /**
   * Schedule job execution based on schedule type
   */
  private scheduleJobExecution(job: ScheduledJob): void {
    const executor = this.jobExecutors.get(job.handler);
    if (!executor) {
      console.error(`No executor registered for handler: ${job.handler}`);
      return;
    }

    let intervalMs: number;

    switch (job.schedule.type) {
      case "interval":
        intervalMs = this.parseInterval(job.schedule.expression);
        break;
      case "once":
        intervalMs = this.parseInterval(job.schedule.expression);
        break;
      case "cron":
        // Cron expressions are not parsed — every "cron" job runs on a
        // flat 1-minute poll regardless of its expression. No job is
        // currently registered with type "cron"; adding one silently gets
        // this wrong schedule rather than the one it asked for.
        console.warn(
          `Job "${job.name}" uses schedule type "cron" (expression: ${job.schedule.expression}), which is not implemented — running on a flat 1-minute interval instead.`,
        );
        intervalMs = 60000;
        break;
      default:
        throw new Error(`Unknown schedule type: ${job.schedule.type}`);
    }

    const timer = setTimeout(async () => {
      await this.executeJob(job.jobId);

      if (job.schedule.type === "interval") {
        this.scheduleJobExecution(job);
      }
    }, intervalMs);

    this.timers.set(job.jobId, timer);
  }

  /**
   * Execute a job
   */
  private async executeJob(jobId: string): Promise<void> {
    const job = this.jobs.get(jobId);
    if (!job) {
      console.error(`Job not found: ${jobId}`);
      return;
    }

    const executor = this.jobExecutors.get(job.handler);
    if (!executor) {
      console.error(`No executor registered for handler: ${job.handler}`);
      return;
    }

    try {
      console.log(`Executing job: ${job.name} (${jobId})`);
      await executor();

      // Update job statistics
      job.lastRun = new Date();
      job.runCount++;

      // Calculate next run time
      if (job.schedule.type === "interval") {
        const intervalMs = this.parseInterval(job.schedule.expression);
        job.nextRun = new Date(Date.now() + intervalMs);
      }

      console.log(`Job completed: ${job.name} (${jobId})`);
    } catch (error) {
      console.error(`Job failed: ${job.name} (${jobId})`, error);
    }
  }

  /**
   * Parse interval expression to milliseconds
   */
  private parseInterval(expression: string): number {
    // Parse expressions like "1h", "30m", "5s", "1000ms"
    const match = expression.match(/^(\d+)(h|m|s|ms)$/);
    if (!match) {
      throw new Error(`Invalid interval expression: ${expression}`);
    }

    const value = Number.parseInt(match[1]!, 10);
    const unit = match[2]!;

    switch (unit) {
      case "h":
        return value * 60 * 60 * 1000;
      case "m":
        return value * 60 * 1000;
      case "s":
        return value * 1000;
      case "ms":
        return value;
      default:
        throw new Error(`Unknown time unit: ${unit}`);
    }
  }

  /**
   * Enable a job
   */
  enableJob(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job) {
      job.enabled = true;
      this.scheduleJobExecution(job);
    }
  }

  /**
   * Disable a job
   */
  disableJob(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job) {
      job.enabled = false;
      const timer = this.timers.get(jobId);
      if (timer) {
        clearTimeout(timer);
        this.timers.delete(jobId);
      }
    }
  }

  /**
   * Remove a job
   */
  removeJob(jobId: string): void {
    this.disableJob(jobId);
    this.jobs.delete(jobId);
  }

  /**
   * Get a job by ID
   */
  getJob(jobId: string): ScheduledJob | undefined {
    return this.jobs.get(jobId);
  }

  /**
   * Get all jobs
   */
  getAllJobs(): ScheduledJob[] {
    return Array.from(this.jobs.values());
  }

  /**
   * Get job statistics
   */
  getStats(): {
    totalJobs: number;
    enabledJobs: number;
    disabledJobs: number;
    totalRuns: number;
  } {
    const jobs = Array.from(this.jobs.values());
    const enabledJobs = jobs.filter((job) => job.enabled).length;
    const totalRuns = jobs.reduce((sum, job) => sum + job.runCount, 0);

    return {
      totalJobs: jobs.length,
      enabledJobs,
      disabledJobs: jobs.length - enabledJobs,
      totalRuns,
    };
  }

  /**
   * Start the scheduler
   */
  start(): void {
    if (this.running) {
      console.log("Scheduler is already running");
      return;
    }

    this.running = true;
    console.log("Scheduler started");

    // Enable all enabled jobs
    for (const job of this.jobs.values()) {
      if (job.enabled) {
        this.scheduleJobExecution(job);
      }
    }
  }

  /**
   * Stop the scheduler
   */
  stop(): void {
    if (!this.running) {
      console.log("Scheduler is not running");
      return;
    }

    this.running = false;
    console.log("Scheduler stopping...");

    // Clear all timers
    for (const [jobId, timer] of this.timers.entries()) {
      clearTimeout(timer);
    }
    this.timers.clear();

    console.log("Scheduler stopped");
  }

  /**
   * Validate job configuration
   */
  validateJob(job: unknown): { valid: boolean; errors: string[] } {
    try {
      ScheduledJobSchema.parse(job);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map((e) => `${e.path.join(".")}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }
}
