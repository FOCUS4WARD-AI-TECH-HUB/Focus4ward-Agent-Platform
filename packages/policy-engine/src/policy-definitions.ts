import { z } from "zod";
import { AGENT_RISK_TIERS, AgentRiskTierSchema } from "@f4w/contracts";

export const PolicyRuleSchema = z.object({
  ruleId: z.string().min(1).max(255),
  name: z.string().min(1).max(255),
  description: z.string().min(1).max(1000),
  riskTier: AgentRiskTierSchema,
  condition: z.object({
    type: z.enum(["event_type", "sensitivity", "source", "custom"]),
    operator: z.enum(["equals", "contains", "matches", "in", "not_in"]),
    value: z.union([z.string(), z.array(z.string()), z.record(z.string(), z.unknown())]),
  }),
  action: z.enum(["allow", "deny", "require_approval", "escalate"]),
  parameters: z.record(z.string(), z.unknown()).optional(),
});

export type PolicyRule = z.infer<typeof PolicyRuleSchema>;

export const PolicyCheckSchema = z.object({
  eventType: z.string().min(1),
  sensitivity: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]),
  source: z.string().min(1),
  sourceAccount: z.string().min(1),
  riskTier: AgentRiskTierSchema,
  context: z.record(z.string(), z.unknown()).optional(),
});

export type PolicyCheck = z.infer<typeof PolicyCheckSchema>;

export const PolicyDecisionSchema = z.object({
  allowed: z.boolean(),
  ruleId: z.string().optional(),
  reason: z.string(),
  requiresApproval: z.boolean().default(false),
  escalationRequired: z.boolean().default(false),
  additionalContext: z.record(z.string(), z.unknown()).optional(),
});

export type PolicyDecision = z.infer<typeof PolicyDecisionSchema>;

// Built-in policy rules
export const builtInPolicyRules: PolicyRule[] = [
  {
    ruleId: "tier-1-observe-only",
    name: "Tier 1 Observe Only",
    description: "Tier 1 agents can only observe and draft, no external effects",
    riskTier: "TIER_1_OBSERVE_DRAFT",
    condition: {
      type: "custom",
      operator: "equals",
      value: "external_action_requested",
    },
    action: "deny",
    parameters: {
      message: "Tier 1 agents are not allowed to perform external actions",
    },
  },
  {
    ruleId: "tier-2-internal-effects",
    name: "Tier 2 Internal Effects",
    description: "Tier 2 agents can perform internal system effects",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    condition: {
      type: "sensitivity",
      operator: "in",
      value: ["PUBLIC", "INTERNAL"],
    },
    action: "allow",
  },
  {
    ruleId: "tier-2-external-approval",
    name: "Tier 2 External Approval",
    description: "Tier 2 agents require approval for external sensitive data",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    condition: {
      type: "sensitivity",
      operator: "in",
      value: ["CONFIDENTIAL", "RESTRICTED"],
    },
    action: "require_approval",
    parameters: {
      requiredRole: "developer",
    },
  },
  {
    ruleId: "tier-3-approval-required",
    name: "Tier 3 Approval Required",
    description: "Tier 3 agents always require approval for external actions",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    condition: {
      type: "custom",
      operator: "equals",
      value: "external_action",
    },
    action: "require_approval",
    parameters: {
      requiredRole: "agent-owner",
    },
  },
  {
    ruleId: "tier-4-escalation-required",
    name: "Tier 4 Escalation Required",
    description: "Tier 4 agents require escalation for any action",
    riskTier: "TIER_4_MONEY_CONTRACT_LEGAL",
    condition: {
      type: "custom",
      operator: "equals",
      value: "any_action",
    },
    action: "escalate",
    parameters: {
      escalationLevel: "critical",
      requiredRole: "administrator",
    },
  },
  {
    ruleId: "restricted-source-approval",
    name: "Restricted Source Approval",
    description: "Events from restricted sources always require approval",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    condition: {
      type: "source",
      operator: "in",
      value: ["external-system", "third-party"],
    },
    action: "require_approval",
    parameters: {
      requiredRole: "auditor",
    },
  },
];
