import { z } from "zod";
import { RunStatusSchema } from "./runtime";

export const RunListQuerySchema = z
  .object({
    limit: z.coerce.number().int().min(1).max(100).default(50),
    state: RunStatusSchema.optional(),
    cursor: z.string().trim().min(1).max(512).optional(),
  })
  .strict();

export type RunListQuery = z.infer<typeof RunListQuerySchema>;
