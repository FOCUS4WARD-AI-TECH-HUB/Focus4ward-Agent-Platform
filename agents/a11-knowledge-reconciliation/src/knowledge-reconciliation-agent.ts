import { z } from "zod";

export const KnowledgeReconciliationAgentDefinition = {
  agentId: "a11-knowledge-reconciliation",
  name: "Knowledge Reconciliation Agent",
  description:
    "Compares approved documents, the document index, Drive and Notion to identify drift, duplicates and conflicts without changing the authoritative state automatically",
  version: "1.0.0",
  ownerName: "Governance Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_3_EXTERNAL_SENSITIVE",
  triggerEventTypes: ["schedule.knowledge_drift_review.due", "document_index.changed"],
  steps: [
    {
      stepType: "RECONCILE_SCAN",
      description: "Scan and compare document sources",
      requiresApproval: false,
      estimatedDuration: 4000,
    },
    {
      stepType: "RECONCILE_REPORT",
      description: "Compile the drift report and conflict queue",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {},
};

export const ReconciliationRequestSchema = z.object({
  reviewDate: z.coerce.date(),
  sourceCount: z.number().int().nonnegative(),
});

export type ReconciliationRequest = z.infer<typeof ReconciliationRequestSchema>;

export const ConflictRecordSchema = z.object({
  sourceA: z.string(),
  sourceB: z.string(),
  conflictType: z.enum(["duplicate", "drift", "authority_conflict"]),
});

export type ConflictRecord = z.infer<typeof ConflictRecordSchema>;

export const DriftReportResultSchema = z.object({
  reviewDate: z.coerce.date(),
  sourceCount: z.number().int().nonnegative(),
  conflicts: z.array(ConflictRecordSchema),
  generatedAt: z.coerce.date(),
});

export type DriftReportResult = z.infer<typeof DriftReportResultSchema>;
