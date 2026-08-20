import { z } from "zod";

export const AGENT_RISK_TIERS = [
  "TIER_1_OBSERVE_DRAFT",
  "TIER_2_INTERNAL_EFFECT",
  "TIER_3_EXTERNAL_SENSITIVE",
  "TIER_4_MONEY_CONTRACT_LEGAL",
] as const;

export const AgentRiskTierSchema = z.enum(AGENT_RISK_TIERS);
export type AgentRiskTier = z.infer<typeof AgentRiskTierSchema>;

export const AGENT_VERSION_STATUSES = ["DRAFT", "ACTIVE", "RETIRED"] as const;
export const AgentVersionStatusSchema = z.enum(AGENT_VERSION_STATUSES);
export type AgentVersionStatus = z.infer<typeof AgentVersionStatusSchema>;

export const EVENT_STATES = [
  "RECEIVED",
  "QUARANTINED",
  "CONSUMED",
  "REJECTED",
] as const;
export const EventStateSchema = z.enum(EVENT_STATES);
export type EventState = z.infer<typeof EventStateSchema>;

export const RUN_STATUSES = [
  "RECEIVED",
  "VALIDATING",
  "PROCESSING",
  "WAITING_FOR_APPROVAL",
  "APPROVED",
  "EXECUTING",
  "VERIFYING",
  "COMPLETED",
  "REJECTED",
  "FAILED",
  "ESCALATED",
  "CANCELLED",
] as const;
export const RunStatusSchema = z.enum(RUN_STATUSES);
export type RunStatus = z.infer<typeof RunStatusSchema>;

export const STEP_STATUSES = [
  "PENDING",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "UNKNOWN",
  "COMPENSATED",
] as const;
export const StepStatusSchema = z.enum(STEP_STATUSES);
export type StepStatus = z.infer<typeof StepStatusSchema>;

export const APPROVAL_DECISIONS = [
  "APPROVED",
  "EDITED",
  "REJECTED",
  "ESCALATED",
  "EXPIRED",
] as const;
export const ApprovalDecisionSchema = z.enum(APPROVAL_DECISIONS);
export type ApprovalDecision = z.infer<typeof ApprovalDecisionSchema>;

export const ACTION_OUTCOMES = [
  "PENDING",
  "SUCCEEDED",
  "FAILED",
  "UNKNOWN",
  "COMPENSATED",
] as const;
export const ActionOutcomeSchema = z.enum(ACTION_OUTCOMES);
export type ActionOutcome = z.infer<typeof ActionOutcomeSchema>;

export const SENSITIVITY_LEVELS = [
  "PUBLIC",
  "INTERNAL",
  "CONFIDENTIAL",
  "RESTRICTED",
] as const;
export const SensitivitySchema = z.enum(SENSITIVITY_LEVELS);
export type Sensitivity = z.infer<typeof SensitivitySchema>;
