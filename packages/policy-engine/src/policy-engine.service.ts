import { PolicyRule, PolicyCheck, PolicyDecision, builtInPolicyRules, PolicyRuleSchema } from "./policy-definitions";
import { z } from "zod";

export class PolicyEngineService {
  private rules: Map<string, PolicyRule> = new Map();
  private policyCache: Map<string, PolicyDecision> = new Map();
  private cacheEnabled: boolean = true;
  private cacheTTL: number = 60000; // 1 minute

  constructor(rules: PolicyRule[] = builtInPolicyRules) {
    // Initialize with built-in rules
    for (const rule of rules) {
      this.rules.set(rule.ruleId, rule);
    }
  }

  /**
   * Evaluate policies for a given context
   */
  async evaluatePolicy(check: PolicyCheck): Promise<PolicyDecision> {
    // Check cache first
    if (this.cacheEnabled) {
      const cacheKey = this.getCacheKey(check);
      const cached = this.policyCache.get(cacheKey);
      if (cached && this.isCacheValid(cached)) {
        return cached;
      }
    }

    // Evaluate all applicable rules
    const applicableRules = this.getApplicableRules(check);
    
    if (applicableRules.length === 0) {
      const decision: PolicyDecision = {
        allowed: true,
        reason: "No applicable policy rules",
        requiresApproval: false,
        escalationRequired: false,
      };
      this.cacheDecision(check, decision);
      return decision;
    }

    // Apply rules in order (most restrictive first)
    for (const rule of applicableRules) {
      const decision = this.applyRule(rule, check);
      if (!decision.allowed || decision.requiresApproval || decision.escalationRequired) {
        this.cacheDecision(check, decision);
        return decision;
      }
    }

    // All rules passed
    const decision: PolicyDecision = {
      allowed: true,
      reason: "All applicable policy rules passed",
      requiresApproval: false,
      escalationRequired: false,
    };
    this.cacheDecision(check, decision);
    return decision;
  }

  /**
   * Get rules applicable to a specific check
   */
  private getApplicableRules(check: PolicyCheck): PolicyRule[] {
    return Array.from(this.rules.values())
      .filter(rule => rule.riskTier === check.riskTier)
      .filter(rule => this.evaluateCondition(rule.condition, check))
      .sort((a, b) => this.getRulePriority(b) - this.getRulePriority(a));
  }

  /**
   * Evaluate a rule condition
   */
  private evaluateCondition(condition: any, check: PolicyCheck): boolean {
    switch (condition.type) {
      case "event_type":
        return this.evaluateOperator(condition.operator, check.eventType, condition.value);
      case "sensitivity":
        return this.evaluateOperator(condition.operator, check.sensitivity, condition.value);
      case "source":
        return this.evaluateOperator(condition.operator, check.source, condition.value);
      case "custom":
        // For custom conditions, check if context contains the condition
        if (check.context) {
          return Object.values(check.context).some(
            value => this.evaluateOperator(condition.operator, value, condition.value)
          );
        }
        return false;
      default:
        return false;
    }
  }

  /**
   * Evaluate an operator
   */
  private evaluateOperator(operator: string, actual: unknown, expected: unknown): boolean {
    switch (operator) {
      case "equals":
        return actual === expected;
      case "contains":
        return typeof actual === "string" && typeof expected === "string" && actual.includes(expected);
      case "matches":
        if (typeof actual === "string" && typeof expected === "string") {
          const regex = new RegExp(expected);
          return regex.test(actual);
        }
        return false;
      case "in":
        return Array.isArray(expected) && expected.includes(actual);
      case "not_in":
        return Array.isArray(expected) && !expected.includes(actual);
      default:
        return false;
    }
  }

  /**
   * Apply a rule to get a decision
   */
  private applyRule(rule: PolicyRule, check: PolicyCheck): PolicyDecision {
    switch (rule.action) {
      case "allow":
        return {
          allowed: true,
          ruleId: rule.ruleId,
          reason: `Allowed by rule: ${rule.name}`,
          requiresApproval: false,
          escalationRequired: false,
        };
      case "deny":
        return {
          allowed: false,
          ruleId: rule.ruleId,
          reason: `Denied by rule: ${rule.name}`,
          requiresApproval: false,
          escalationRequired: false,
          additionalContext: rule.parameters,
        };
      case "require_approval":
        return {
          allowed: true,
          ruleId: rule.ruleId,
          reason: `Approval required by rule: ${rule.name}`,
          requiresApproval: true,
          escalationRequired: false,
          additionalContext: rule.parameters,
        };
      case "escalate":
        return {
          allowed: true,
          ruleId: rule.ruleId,
          reason: `Escalation required by rule: ${rule.name}`,
          requiresApproval: false,
          escalationRequired: true,
          additionalContext: rule.parameters,
        };
      default:
        return {
          allowed: true,
          reason: "Unknown rule action, defaulting to allow",
          requiresApproval: false,
          escalationRequired: false,
        };
    }
  }

  /**
   * Get rule priority for ordering
   */
  private getRulePriority(rule: PolicyRule): number {
    // Higher priority for more restrictive actions
    switch (rule.action) {
      case "deny":
        return 100;
      case "escalate":
        return 80;
      case "require_approval":
        return 60;
      case "allow":
        return 40;
      default:
        return 20;
    }
  }

  /**
   * Add a custom policy rule
   */
  addRule(rule: PolicyRule): void {
    this.rules.set(rule.ruleId, rule);
    this.clearCache();
  }

  /**
   * Remove a policy rule
   */
  removeRule(ruleId: string): void {
    this.rules.delete(ruleId);
    this.clearCache();
  }

  /**
   * Update a policy rule
   */
  updateRule(ruleId: string, updates: Partial<PolicyRule>): void {
    const existing = this.rules.get(ruleId);
    if (existing) {
      const updated = { ...existing, ...updates };
      this.rules.set(ruleId, updated);
      this.clearCache();
    }
  }

  /**
   * Get all rules
   */
  getAllRules(): PolicyRule[] {
    return Array.from(this.rules.values());
  }

  /**
   * Get rules by risk tier
   */
  getRulesByRiskTier(riskTier: string): PolicyRule[] {
    return Array.from(this.rules.values()).filter(rule => rule.riskTier === riskTier);
  }

  /**
   * Enable or disable cache
   */
  setCacheEnabled(enabled: boolean): void {
    this.cacheEnabled = enabled;
    if (!enabled) {
      this.clearCache();
    }
  }

  /**
   * Clear the policy cache
   */
  clearCache(): void {
    this.policyCache.clear();
  }

  /**
   * Get cache key for a check.
   *
   * Must cover every field a rule can condition on. `context` in particular
   * carries actionKind: without it, a draft-only decision and an
   * external-action decision for the same event collided, and the cached
   * "allowed" from the draft was served to the external action — the cache
   * silently overrode the tier-1 deny rule. Keys are sorted so that two
   * equivalent contexts produce one entry.
   */
  private getCacheKey(check: PolicyCheck): string {
    const context = check.context
      ? JSON.stringify(check.context, Object.keys(check.context).sort())
      : "";

    return [
      check.eventType,
      check.sensitivity,
      check.source,
      check.sourceAccount,
      check.riskTier,
      context,
    ].join(":");
  }

  /**
   * Cache a decision
   */
  private cacheDecision(check: PolicyCheck, decision: PolicyDecision): void {
    if (!this.cacheEnabled) return;
    
    const cacheKey = this.getCacheKey(check);
    this.policyCache.set(cacheKey, {
      ...decision,
      cachedAt: Date.now(),
    } as any);
  }

  /**
   * Check if cache entry is still valid
   */
  private isCacheValid(cached: any): boolean {
    return Date.now() - cached.cachedAt < this.cacheTTL;
  }

  /**
   * Validate a policy rule
   */
  validateRule(rule: unknown): { valid: boolean; errors: string[] } {
    try {
      PolicyRuleSchema.parse(rule);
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
   * Get policy engine statistics
   */
  getStats(): {
    totalRules: number;
    cacheEnabled: boolean;
    cacheSize: number;
    cacheTTL: number;
  } {
    return {
      totalRules: this.rules.size,
      cacheEnabled: this.cacheEnabled,
      cacheSize: this.policyCache.size,
      cacheTTL: this.cacheTTL,
    };
  }
}
