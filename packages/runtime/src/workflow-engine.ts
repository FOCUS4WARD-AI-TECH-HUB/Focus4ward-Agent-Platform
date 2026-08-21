export interface WorkflowJob<
  TPayload extends object = Record<string, unknown>,
> {
  name: string;
  payload: TPayload;
  singletonKey?: string;
}

export interface WorkflowEngine {
  start(): Promise<void>;
  stop(): Promise<void>;
  enqueue<TPayload extends object>(
    job: WorkflowJob<TPayload>,
  ): Promise<string | null>;
}
