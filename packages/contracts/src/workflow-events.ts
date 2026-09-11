import { z } from "zod";
import { ApprovalDecisionSchema } from "./runtime";

export const WorkflowRunCreatedSchema = z
  .object({
    runId: z.uuid(),
    eventId: z.string().trim().min(1).max(255),
    agentVersionId: z.uuid(),
  })
  .strict();

export type WorkflowRunCreated = z.infer<typeof WorkflowRunCreatedSchema>;

export const WorkflowRunDecidedSchema = z
  .object({
    runId: z.uuid(),
    approvalId: z.uuid(),
    decision: ApprovalDecisionSchema,
  })
  .strict();

export type WorkflowRunDecided = z.infer<typeof WorkflowRunDecidedSchema>;
