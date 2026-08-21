import { z } from "zod";

export const WorkflowRunCreatedSchema = z
  .object({
    runId: z.uuid(),
    eventId: z.string().trim().min(1).max(255),
    agentVersionId: z.uuid(),
  })
  .strict();

export type WorkflowRunCreated = z.infer<typeof WorkflowRunCreatedSchema>;
