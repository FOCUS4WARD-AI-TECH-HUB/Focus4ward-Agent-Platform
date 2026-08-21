import type {
  WorkflowEngine,
  WorkflowJob,
  WorkflowJobHandler,
} from "./workflow-engine";

interface BossJob {
  id: string;
  data: object;
}

interface BossHandle {
  start(): Promise<unknown>;
  stop(): Promise<void>;
  createQueue(name: string): Promise<void>;
  work(
    name: string,
    options: { batchSize: number },
    handler: (jobs: BossJob[]) => Promise<void>,
  ): Promise<string>;
  send(
    name: string,
    data: object,
    options: {
      singletonKey?: string;
      retryLimit: number;
      retryDelay: number;
      retryBackoff: boolean;
      expireInSeconds: number;
    },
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
    }) as unknown as BossHandle;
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
      retryLimit: job.retryLimit ?? 5,
      retryDelay: job.retryDelaySeconds ?? 30,
      retryBackoff: true,
      expireInSeconds: job.expireInSeconds ?? 300,
    });
  }

  async register<TPayload extends object>(
    name: string,
    handler: WorkflowJobHandler<TPayload>,
  ): Promise<void> {
    if (!this.boss) {
      throw new Error("WorkflowEngine must be started before register");
    }

    if (!this.initializedQueues.has(name)) {
      await this.boss.createQueue(name);
      this.initializedQueues.add(name);
    }

    await this.boss.work(name, { batchSize: 1 }, async (jobs) => {
      const job = jobs[0];
      if (!job) {
        return;
      }
      await handler(job.data as TPayload, { jobId: job.id });
    });
  }
}
