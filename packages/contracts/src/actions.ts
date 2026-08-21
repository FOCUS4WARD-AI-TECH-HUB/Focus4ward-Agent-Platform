import { createHash } from "node:crypto";
import { z } from "zod";

export const ProtectedActionSchema = z
  .object({
    connector: z.string().trim().min(1).max(120),
    operation: z.string().trim().min(1).max(120),
    target: z.string().trim().min(1).max(512),
    arguments: z.record(z.string(), z.unknown()),
    source_revision: z.string().trim().min(1).max(255),
    policy_version: z.string().trim().min(1).max(120),
  })
  .strict();

export type ProtectedAction = z.infer<typeof ProtectedActionSchema>;

function stableValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stableValue);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, child]) => [key, stableValue(child)]),
    );
  }

  return value;
}

export function hashProtectedAction(input: ProtectedAction): string {
  const action = ProtectedActionSchema.parse(input);
  return createHash("sha256")
    .update(JSON.stringify(stableValue(action)))
    .digest("hex");
}
