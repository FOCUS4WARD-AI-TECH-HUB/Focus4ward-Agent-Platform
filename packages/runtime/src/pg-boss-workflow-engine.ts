import type { WorkflowEngine, WorkflowJob } from "./workflow-engine";

interface BossHandle {
  start(): Promise<unknown>;
  stop(): Promise<void>;
  createQueue(name: string): Promise<void>;
  send(
    name: string,
    data: object,
    options: { singletonKey?: string },
  ): Promise<string | null>;
}

export class PgBossWorkflowEngine implements WorkflowEngine {
  private boss: BossHandle | undefined;
  private readonly initializedQueues = new Set<string>();

  constructor(
    private readonly connectionString: string,
    private readonly schema = "pgboss",
  ) {}

  async start(): Promise<void> {
    const { PgBoss } = await import("pg-boss");
    this.boss ??= new PgBoss({
      connectionString: this.connectionString,
      schema: this.schema,
    });
    await this.boss.start();
  }

  async stop(): Promise<void> {
    await this.boss?.stop();
  }

  async enqueue<TPayload extends object>(
    job: WorkflowJob<TPayload>,
  ): Promise<string | null> {
    if (!this.boss) {
      throw new Error("WorkflowEngine must be started before enqueue");
    }

    if (!this.initializedQueues.has(job.name)) {
      await this.boss.createQueue(job.name);
      this.initializedQueues.add(job.name);
    }

    return this.boss.send(job.name, job.payload, {
      singletonKey: job.singletonKey,
    });
  }
}
