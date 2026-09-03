import { z } from "zod";
import { AGENT_RISK_TIERS, AgentRiskTierSchema } from "@f4w/contracts";

const AgentDefinitionValidationSchema = z.object({
  agentId: z.string().min(1).max(255).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(255),
  ownerName: z.string().min(1).max(255),
  escalationOwner: z.string().max(255).optional(),
  riskTier: AgentRiskTierSchema,
  active: z.boolean().default(false),
});

const AgentVersionValidationSchema = z.object({
  agentId: z.string().min(1).max(255),
  version: z.number().int().positive(),
  status: z.enum(["DRAFT", "ACTIVE", "RETIRED"]),
  definition: z.object({
    name: z.string().min(1).max(255),
    description: z.string().min(1).max(1000),
    triggerEventTypes: z.array(z.string().min(1)).min(1),
    riskTier: AgentRiskTierSchema,
    steps: z.array(z.object({
      stepType: z.string().min(1),
      description: z.string().min(1).max(500),
      requiresApproval: z.boolean().default(false),
      estimatedDuration: z.number().int().positive().optional(),
    })).min(1),
  }),
  configHash: z.string().length(64).regex(/^[a-f0-9]{64}$/),
});

export class AgentValidationService {
  /**
   * Validate agent definition input
   */
  validateAgentDefinition(input: unknown) {
    return AgentDefinitionValidationSchema.parse(input);
  }

  /**
   * Validate agent version input
   */
  validateAgentVersion(input: unknown) {
    return AgentVersionValidationSchema.parse(input);
  }

  /**
   * Validate that a version can be activated
   */
  validateActivation(version: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (version.status !== "DRAFT") {
      errors.push("Only DRAFT versions can be activated");
    }

    if (!version.definition || !version.definition.steps) {
      errors.push("Version must have defined steps");
    }

    if (version.definition?.steps && version.definition.steps.length === 0) {
      errors.push("Version must have at least one step");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Validate risk tier consistency
   */
  validateRiskTierConsistency(agentRiskTier: string, versionRiskTier: string): boolean {
    return agentRiskTier === versionRiskTier;
  }

  /**
   * Check if agent definition is complete for activation
   */
  validateAgentForActivation(agent: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!agent.escalationOwner) {
      errors.push("Agent must have an escalation owner for activation");
    }

    if (!agent.active) {
      errors.push("Agent must be active to have active versions");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
