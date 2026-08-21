export interface WorkflowJob<
  TPayload extends object = Record<string, unknown>,
> {
  name: string;
  payload: TPayload;
  singletonKey?: string;
  retryLimit?: number;
  retryDelaySeconds?: number;
  expireInSeconds?: number;
}

export interface WorkflowJobContext {
  jobId: string;
}

export type WorkflowJobHandler<TPayload extends object> = (
  payload: TPayload,
  context: WorkflowJobContext,
) => Promise<void>;

export interface WorkflowEngine {
  start(): Promise<void>;
  stop(): Promise<void>;
  enqueue<TPayload extends object>(
    job: WorkflowJob<TPayload>,
  ): Promise<string | null>;
  register<TPayload extends object>(
    name: string,
    handler: WorkflowJobHandler<TPayload>,
  ): Promise<void>;
}
