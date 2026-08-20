import { z } from "zod";
import { SensitivitySchema } from "./runtime";

const identifier = z.string().trim().min(1).max(255);

export const CanonicalEventSchema = z
  .object({
    event_id: identifier,
    event_type: z
      .string()
      .trim()
      .regex(/^[a-z][a-z0-9]*(?:\.[a-z0-9_-]+)+$/)
      .max(160),
    occurred_at: z.iso.datetime({ offset: true }),
    received_at: z.iso.datetime({ offset: true }),
    source: identifier,
    source_account: identifier,
    source_object_id: identifier,
    dedupe_key: z.string().trim().min(1).max(512),
    correlation_id: z.string().trim().min(1).max(255).optional(),
    schema_version: z
      .string()
      .trim()
      .regex(/^\d+\.\d+(?:\.\d+)?$/),
    payload_ref: z.string().trim().min(1).max(2048),
    payload_sha256: z.string().regex(/^[a-f0-9]{64}$/),
    sensitivity: SensitivitySchema,
    signature_verified: z.boolean(),
    trace_id: z.string().regex(/^[a-f0-9]{32}$/),
  })
  .strict()
  .superRefine((event, context) => {
    if (Date.parse(event.received_at) < Date.parse(event.occurred_at)) {
      context.addIssue({
        code: "custom",
        path: ["received_at"],
        message: "received_at cannot be earlier than occurred_at",
      });
    }
  });

export type CanonicalEvent = z.infer<typeof CanonicalEventSchema>;

export const EventAcceptanceSchema = z.object({
  event_id: z.string(),
  disposition: z.enum(["ACCEPTED", "DUPLICATE"]),
  run_ids: z.array(z.string()),
});

export type EventAcceptance = z.infer<typeof EventAcceptanceSchema>;
