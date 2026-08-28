import { SchedulerService } from "./scheduler.service";
import { JobRegistry } from "./job-registry";
import { JobExecutor } from "./job-executor";

async function main() {
  console.log("Starting Focus4ward Scheduler Service...");

  // Initialize components
  const scheduler = new SchedulerService();
  const registry = new JobRegistry();
  const executor = new JobExecutor();

  // Register built-in jobs
  registry.createBuiltInJobs();

  // Register built-in executors
  executor.registerBuiltInExecutors();

  // Register executors with scheduler
  for (const [handler, execFn] of executor.getExecutors().entries()) {
    scheduler.registerExecutor(handler, execFn);
  }

  // Register jobs with scheduler
  for (const job of registry.getAllJobs()) {
    scheduler.scheduleJob(job);
  }

  // Start the scheduler
  scheduler.start();

  // Print statistics
  console.log("Scheduler Statistics:");
  console.log(JSON.stringify(scheduler.getStats(), null, 2));
  console.log("Job Registry Statistics:");
  console.log(JSON.stringify(registry.getStats(), null, 2));

  // Graceful shutdown
  process.on("SIGINT", () => {
    console.log("Received SIGINT, shutting down gracefully...");
    scheduler.stop();
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    console.log("Received SIGTERM, shutting down gracefully...");
    scheduler.stop();
    process.exit(0);
  });

  console.log("Scheduler service running. Press Ctrl+C to stop.");
}

main().catch(error => {
  console.error("Failed to start scheduler service:", error);
  process.exit(1);
});
