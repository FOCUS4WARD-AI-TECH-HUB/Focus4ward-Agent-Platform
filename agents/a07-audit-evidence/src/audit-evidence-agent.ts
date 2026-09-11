import { z } from "zod";

export const AuditEvidenceAgentDefinition = {
  agentId: "a07-audit-evidence",
  name: "Audit Evidence Agent",
  description:
    "Collects, classifies and summarizes client evidence against the approved control framework while maintaining strict provenance and auditor control",
  version: "1.0.0",
  maturity: "DESIGN",
  ownerName: "Consulting Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["audit.engagement.kickoff", "audit.evidence.received"],
  steps: [
    {
      stepType: "AUDIT_INVENTORY",
      description: "Inventory and classify new evidence",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "AUDIT_MAP_CONTROLS",
      description: "Map evidence to the control framework and draft observations",
      requiresApproval: false,
      estimatedDuration: 4000,
    },
    {
      stepType: "AUDIT_NOTIFY_REVIEWER",
      description: "Notify the reviewer queue",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {
    controlFramework: "T.A.I.T.",
  },
};

export const EngagementRequestSchema = z.object({
  engagementId: z.string().min(1).max(255),
  clientName: z.string().min(1).max(255),
  evidenceCount: z.number().int().nonnegative(),
  /** Scoped Google Drive file identifiers; A-07 may inventory, never mutate them. */
  driveFileIds: z.array(z.string().min(1).max(255)).max(1_000).default([]),
});

export type EngagementRequest = z.infer<typeof EngagementRequestSchema>;

export const EvidenceGapSchema = z.object({
  control: z.string(),
  status: z.enum(["complete", "partial", "missing"]),
});

export type EvidenceGap = z.infer<typeof EvidenceGapSchema>;

export const AuditRegisterResultSchema = z.object({
  engagementId: z.string(),
  clientName: z.string(),
  evidenceCount: z.number().int().nonnegative(),
  gaps: z.array(EvidenceGapSchema),
  generatedAt: z.coerce.date(),
});

export type AuditRegisterResult = z.infer<typeof AuditRegisterResultSchema>;
