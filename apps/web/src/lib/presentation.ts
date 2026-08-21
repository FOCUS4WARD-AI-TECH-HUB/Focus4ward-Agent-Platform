import type { AgentRiskTier, RunStatus } from "@f4w/contracts";

export const RUN_STATE_LABELS: Record<RunStatus, string> = {
  RECEIVED: "Received",
  VALIDATING: "Validating",
  PROCESSING: "Processing",
  WAITING_FOR_APPROVAL: "Waiting approval",
  APPROVED: "Approved",
  EXECUTING: "Executing",
  VERIFYING: "Verifying",
  COMPLETED: "Completed",
  REJECTED: "Rejected",
  FAILED: "Failed",
  ESCALATED: "Escalated",
  CANCELLED: "Cancelled",
};

export const RISK_LABELS: Record<AgentRiskTier, string> = {
  TIER_1_OBSERVE_DRAFT: "Tier 1 · Observe",
  TIER_2_INTERNAL_EFFECT: "Tier 2 · Internal",
  TIER_3_EXTERNAL_SENSITIVE: "Tier 3 · Sensitive",
  TIER_4_MONEY_CONTRACT_LEGAL: "Tier 4 · Critical",
};

export function stateTone(
  state: RunStatus,
): "success" | "danger" | "warning" | "info" | "neutral" {
  if (state === "COMPLETED" || state === "APPROVED") return "success";
  if (state === "FAILED" || state === "REJECTED") return "danger";
  if (
    state === "WAITING_FOR_APPROVAL" ||
    state === "ESCALATED" ||
    state === "CANCELLED"
  )
    return "warning";
  if (["VALIDATING", "PROCESSING", "EXECUTING", "VERIFYING"].includes(state))
    return "info";
  return "neutral";
}
