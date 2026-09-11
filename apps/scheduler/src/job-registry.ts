import type { z } from "zod";
import { ScheduledJob, ScheduledJobSchema } from "./scheduler.service";
import crypto from "crypto";

type ScheduledJobInput = Omit<z.input<typeof ScheduledJobSchema>, "jobId">;

export class JobRegistry {
  private jobs: Map<string, ScheduledJob> = new Map();

  /**
   * Register a job. Runs through ScheduledJobSchema so defaults
   * (runCount: 0, enabled: true) actually apply — building the object by
   * hand left runCount undefined at runtime despite ScheduledJob's type
   * claiming it was always a number.
   */
  registerJob(job: ScheduledJobInput): string {
    const jobId = crypto.randomUUID();
    const fullJob = ScheduledJobSchema.parse({ ...job, jobId });

    this.jobs.set(jobId, fullJob);
    return jobId;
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
   * Get jobs by handler
   */
  getJobsByHandler(handler: string): ScheduledJob[] {
    return Array.from(this.jobs.values()).filter(
      (job) => job.handler === handler,
    );
  }

  /**
   * Update a job
   */
  updateJob(jobId: string, updates: Partial<ScheduledJob>): void {
    const job = this.jobs.get(jobId);
    if (job) {
      const updated = { ...job, ...updates };
      this.jobs.set(jobId, updated);
    }
  }

  /**
   * Remove a job
   */
  removeJob(jobId: string): void {
    this.jobs.delete(jobId);
  }

  /**
   * Clear all jobs
   */
  clearJobs(): void {
    this.jobs.clear();
  }

  /**
   * Get registry statistics
   */
  getStats(): {
    totalJobs: number;
    enabledJobs: number;
    jobsByHandler: Record<string, number>;
  } {
    const jobs = Array.from(this.jobs.values());
    const enabledJobs = jobs.filter((job) => job.enabled).length;
    const jobsByHandler: Record<string, number> = {};

    for (const job of jobs) {
      jobsByHandler[job.handler] = (jobsByHandler[job.handler] || 0) + 1;
    }

    return {
      totalJobs: jobs.length,
      enabledJobs,
      jobsByHandler,
    };
  }

  /**
   * Create built-in jobs
   */
  createBuiltInJobs(): void {
    // Daily system health check
    this.registerJob({
      name: "daily-health-check",
      description: "Run daily system health checks",
      schedule: {
        type: "interval",
        expression: "24h",
      },
      handler: "healthCheck",
      enabled: true,
    });

    // Hourly metrics collection
    this.registerJob({
      name: "hourly-metrics-collection",
      description: "Collect system metrics every hour",
      schedule: {
        type: "interval",
        expression: "1h",
      },
      handler: "metricsCollection",
      enabled: true,
    });

    // Approval queue cleanup
    this.registerJob({
      name: "approval-queue-cleanup",
      description: "Clean up expired approval requests",
      schedule: {
        type: "interval",
        expression: "1h",
      },
      handler: "approvalQueueCleanup",
      enabled: true,
    });

    // Daily brief generation
    this.registerJob({
      name: "daily-brief-generation",
      description: "Generate daily briefs for users",
      schedule: {
        type: "interval",
        expression: "24h",
      },
      handler: "dailyBriefGeneration",
      enabled: true,
    });

    // a03-crm-next-best-action: daily pipeline digest
    this.registerJob({
      name: "pipeline-digest-generation",
      description: "Generate the daily CRM next-best-action pipeline digest",
      schedule: {
        type: "interval",
        expression: "24h",
      },
      handler: "pipelineDigestGeneration",
      enabled: true,
    });

    // a08-revenue-cash: weekly financial narrative
    this.registerJob({
      name: "weekly-financial-report-generation",
      description: "Generate the weekly revenue and cash narrative",
      schedule: {
        type: "interval",
        expression: "168h",
      },
      handler: "weeklyFinancialReportGeneration",
      enabled: true,
    });

    // a11-knowledge-reconciliation: weekly drift review
    this.registerJob({
      name: "knowledge-drift-review-generation",
      description: "Generate the knowledge reconciliation drift report",
      schedule: {
        type: "interval",
        expression: "168h",
      },
      handler: "knowledgeDriftReviewGeneration",
      enabled: true,
    });

    // a14-notion-sync: nightly workbook-to-Notion mirror
    this.registerJob({
      name: "notion-sync-generation",
      description: "Run the nightly workbook-to-Notion sync",
      schedule: {
        type: "interval",
        expression: "24h",
      },
      handler: "notionSyncGeneration",
      enabled: true,
    });

    // a01-lead-intake: the trigger for the mailbox-driven flow. Without
    // this, nothing ever detects a new lead email and A-01's
    // "mailbox.message.received" path is never invoked in production.
    this.registerJob({
      name: "mailbox-poll",
      description: "Poll contactus@focus4ward.ai for new leads and trigger A-01",
      schedule: {
        type: "interval",
        expression: "2m",
      },
      handler: "mailboxPoll",
      enabled: true,
    });

    // a13-inbox-triage: the trigger for info@'s mailbox-driven flow.
    // Without this, nothing ever detects a new support message and A-13's
    // "message.received" path is never invoked in production.
    this.registerJob({
      name: "info-mailbox-poll",
      description: "Poll info@focus4ward.ai for new messages and trigger A-13",
      schedule: {
        type: "interval",
        expression: "2m",
      },
      handler: "infoMailboxPoll",
      enabled: true,
    });
  }
}
