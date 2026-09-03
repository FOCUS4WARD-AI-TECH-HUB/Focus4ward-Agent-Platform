import { PolicyRule, PolicyCheck, PolicyDecision, PolicyCheckSchema, PolicyDecisionSchema } from "./policy-definitions";
import { z } from "zod";

export class PolicyValidationService {
  /**
   * Validate that a policy check has all required fields
   */
  validatePolicyCheck(check: unknown): { valid: boolean; errors: string[] } {
    try {
      PolicyCheckSchema.parse(check);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }

  /**
   * Validate that a policy decision is properly formed
   */
  validatePolicyDecision(decision: unknown): { valid: boolean; errors: string[] } {
    try {
      PolicyDecisionSchema.parse(decision);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }

  /**
   * Validate that policy rules don't have conflicts
   */
  validateRuleConsistency(rules: PolicyRule[]): { valid: boolean; conflicts: string[] } {
    const conflicts: string[] = [];

    // Check for duplicate rule IDs
    const ruleIds = new Set<string>();
    for (const rule of rules) {
      if (ruleIds.has(rule.ruleId)) {
        conflicts.push(`Duplicate rule ID: ${rule.ruleId}`);
      }
      ruleIds.add(rule.ruleId);
    }

    // Check for conflicting rules on same risk tier
    const rulesByTier = new Map<string, PolicyRule[]>();
    for (const rule of rules) {
      if (!rulesByTier.has(rule.riskTier)) {
        rulesByTier.set(rule.riskTier, []);
      }
      rulesByTier.get(rule.riskTier)!.push(rule);
    }

    for (const [tier, tierRules] of rulesByTier.entries()) {
      const allowRules = tierRules.filter(r => r.action === "allow");
      const denyRules = tierRules.filter(r => r.action === "deny");

      if (allowRules.length > 0 && denyRules.length > 0) {
        // Check if they apply to similar conditions
        for (const allowRule of allowRules) {
          for (const denyRule of denyRules) {
            if (this.haveSimilarConditions(allowRule.condition, denyRule.condition)) {
              conflicts.push(`Conflicting rules for tier ${tier}: ${allowRule.ruleId} (allow) and ${denyRule.ruleId} (deny)`);
            }
          }
        }
      }
    }

    return {
      valid: conflicts.length === 0,
      conflicts,
    };
  }

  /**
   * Check if two conditions are similar enough to cause conflicts
   */
  private haveSimilarConditions(condition1: any, condition2: any): boolean {
    return (
      condition1.type === condition2.type &&
      condition1.operator === condition2.operator &&
      JSON.stringify(condition1.value) === JSON.stringify(condition2.value)
    );
  }

  /**
   * Validate that approval requirements are properly configured
   */
  validateApprovalConfiguration(decision: PolicyDecision): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (decision.requiresApproval) {
      if (!decision.additionalContext || !decision.additionalContext.requiredRole) {
        errors.push("Approval required but no required role specified");
      }
    }

    if (decision.escalationRequired) {
      if (!decision.additionalContext || !decision.additionalContext.requiredRole) {
        errors.push("Escalation required but no required role specified");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Validate risk tier progression
   */
  validateRiskTierProgression(currentTier: string, proposedTier: string): { valid: boolean; warnings: string[] } {
    const tierOrder = [
      "TIER_1_OBSERVE_DRAFT",
      "TIER_2_INTERNAL_EFFECT",
      "TIER_3_EXTERNAL_SENSITIVE",
      "TIER_4_MONEY_CONTRACT_LEGAL",
    ];

    const currentIndex = tierOrder.indexOf(currentTier);
    const proposedIndex = tierOrder.indexOf(proposedTier);

    const warnings: string[] = [];

    if (proposedIndex > currentIndex) {
      warnings.push("Increasing risk tier requires additional approval and safeguards");
    }

    if (proposedIndex < currentIndex) {
      warnings.push("Decreasing risk tier may affect existing policy compliance");
    }

    return {
      valid: true, // Always valid, just warnings
      warnings,
    };
  }
}
