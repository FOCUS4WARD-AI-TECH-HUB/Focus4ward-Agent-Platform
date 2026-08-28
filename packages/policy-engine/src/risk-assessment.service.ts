import { AGENT_RISK_TIERS, AgentRiskTierSchema, AgentRiskTier } from "@f4w/contracts";
import { z } from "zod";

export const RiskFactorsSchema = z.object({
  dataSensitivity: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]),
  externalSystemAccess: z.boolean(),
  piiInvolved: z.boolean(),
  financialImpact: z.enum(["NONE", "LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  userConsent: z.boolean(),
  regulatoryCompliance: z.array(z.string()).optional(),
  dataVolume: z.enum(["SMALL", "MEDIUM", "LARGE", "MASSIVE"]),
  processingFrequency: z.enum(["ONE_TIME", "OCCASIONAL", "REGULAR", "CONTINUOUS"]),
});

export type RiskFactors = z.infer<typeof RiskFactorsSchema>;

export const RiskAssessmentSchema = z.object({
  overallRiskTier: AgentRiskTierSchema,
  riskScore: z.number().min(0).max(100),
  factors: RiskFactorsSchema,
  mitigations: z.array(z.string()),
  recommendations: z.array(z.string()),
});

export type RiskAssessment = z.infer<typeof RiskAssessmentSchema>;

export class RiskAssessmentService {
  /**
   * Assess risk tier based on risk factors
   */
  assessRisk(factors: RiskFactors): RiskAssessment {
    const validated = RiskFactorsSchema.parse(factors);
    
    // Calculate risk score
    const riskScore = this.calculateRiskScore(validated);
    
    // Determine risk tier
    const riskTier = this.determineRiskTier(riskScore, validated);
    
    // Generate mitigations
    const mitigations = this.generateMitigations(validated, riskTier);
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(validated, riskTier);

    return {
      overallRiskTier: riskTier,
      riskScore,
      factors: validated,
      mitigations,
      recommendations,
    };
  }

  /**
   * Calculate numerical risk score (0-100)
   */
  private calculateRiskScore(factors: RiskFactors): number {
    let score = 0;

    // Data sensitivity (0-30 points)
    const sensitivityScores = {
      "PUBLIC": 0,
      "INTERNAL": 10,
      "CONFIDENTIAL": 20,
      "RESTRICTED": 30,
    };
    score += sensitivityScores[factors.dataSensitivity];

    // External system access (0-15 points)
    if (factors.externalSystemAccess) score += 15;

    // PII involved (0-15 points)
    if (factors.piiInvolved) score += 15;

    // Financial impact (0-20 points)
    const financialScores = {
      "NONE": 0,
      "LOW": 5,
      "MEDIUM": 10,
      "HIGH": 15,
      "CRITICAL": 20,
    };
    score += financialScores[factors.financialImpact];

    // User consent (0-10 points)
    if (!factors.userConsent) score += 10;

    // Data volume (0-10 points)
    const volumeScores = {
      "SMALL": 0,
      "MEDIUM": 3,
      "LARGE": 6,
      "MASSIVE": 10,
    };
    score += volumeScores[factors.dataVolume];

    // Processing frequency (0-10 points)
    const frequencyScores = {
      "ONE_TIME": 0,
      "OCCASIONAL": 3,
      "REGULAR": 6,
      "CONTINUOUS": 10,
    };
    score += frequencyScores[factors.processingFrequency];

    return Math.min(score, 100);
  }

  /**
   * Determine risk tier based on score and factors
   */
  private determineRiskTier(score: number, factors: RiskFactors): AgentRiskTier {
    // Special cases that override score-based tier
    if (factors.financialImpact === "CRITICAL" || factors.dataSensitivity === "RESTRICTED") {
      return "TIER_4_MONEY_CONTRACT_LEGAL";
    }

    if (factors.financialImpact === "HIGH" || factors.dataSensitivity === "CONFIDENTIAL") {
      return "TIER_3_EXTERNAL_SENSITIVE";
    }

    // Score-based tier assignment
    if (score >= 70) {
      return "TIER_4_MONEY_CONTRACT_LEGAL";
    } else if (score >= 50) {
      return "TIER_3_EXTERNAL_SENSITIVE";
    } else if (score >= 30) {
      return "TIER_2_INTERNAL_EFFECT";
    } else {
      return "TIER_1_OBSERVE_DRAFT";
    }
  }

  /**
   * Generate mitigations based on risk factors
   */
  private generateMitigations(factors: RiskFactors, riskTier: string): string[] {
    const mitigations: string[] = [];

    if (factors.piiInvolved) {
      mitigations.push("Implement PII masking and encryption");
      mitigations.push("Ensure GDPR/CCPA compliance");
    }

    if (factors.externalSystemAccess) {
      mitigations.push("Use secure API authentication");
      mitigations.push("Implement rate limiting");
      mitigations.push("Monitor external system access logs");
    }

    if (factors.dataSensitivity === "RESTRICTED" || factors.dataSensitivity === "CONFIDENTIAL") {
      mitigations.push("Implement role-based access control");
      mitigations.push("Enable comprehensive audit logging");
      mitigations.push("Use encryption for data at rest and in transit");
    }

    if (factors.financialImpact !== "NONE") {
      mitigations.push("Require approval for financial operations");
      mitigations.push("Implement dual-control for critical financial actions");
      mitigations.push("Maintain detailed financial audit trail");
    }

    if (riskTier === "TIER_4_MONEY_CONTRACT_LEGAL") {
      mitigations.push("Require legal review for operations");
      mitigations.push("Implement compliance monitoring");
      mitigations.push("Establish escalation procedures");
    }

    if (riskTier === "TIER_3_EXTERNAL_SENSITIVE") {
      mitigations.push("Require human approval for external actions");
      mitigations.push("Implement real-time monitoring");
    }

    return mitigations;
  }

  /**
   * Generate recommendations based on risk assessment
   */
  private generateRecommendations(factors: RiskFactors, riskTier: string): string[] {
    const recommendations: string[] = [];

    if (riskTier === "TIER_1_OBSERVE_DRAFT") {
      recommendations.push("Consider using this agent for non-critical operations");
      recommendations.push("Monitor for unintended side effects");
    }

    if (riskTier === "TIER_2_INTERNAL_EFFECT") {
      recommendations.push("Implement comprehensive testing before deployment");
      recommendations.push("Establish rollback procedures");
    }

    if (riskTier === "TIER_3_EXTERNAL_SENSITIVE") {
      recommendations.push("Establish approval workflows for external actions");
      recommendations.push("Implement circuit breakers for external system failures");
      recommendations.push("Regular security reviews required");
    }

    if (riskTier === "TIER_4_MONEY_CONTRACT_LEGAL") {
      recommendations.push("Require C-level approval for deployment");
      recommendations.push("Implement real-time compliance monitoring");
      recommendations.push("Establish legal review process");
      recommendations.push("Create incident response procedures");
    }

    if (factors.processingFrequency === "CONTINUOUS") {
      recommendations.push("Implement resource monitoring and throttling");
      recommendations.push("Establish capacity planning procedures");
    }

    if (factors.dataVolume === "MASSIVE") {
      recommendations.push("Implement data partitioning and sharding strategies");
      recommendations.push("Optimize query performance");
    }

    return recommendations;
  }

  /**
   * Compare two risk assessments
   */
  compareRisks(assessment1: RiskAssessment, assessment2: RiskAssessment): {
    tierChanged: boolean;
    scoreDelta: number;
    newFactors: string[];
    resolvedFactors: string[];
  } {
    const tierChanged = assessment1.overallRiskTier !== assessment2.overallRiskTier;
    const scoreDelta = assessment2.riskScore - assessment1.riskScore;

    // Identify new risk factors
    const newFactors: string[] = [];
    if (assessment2.factors.externalSystemAccess && !assessment1.factors.externalSystemAccess) {
      newFactors.push("externalSystemAccess");
    }
    if (assessment2.factors.piiInvolved && !assessment1.factors.piiInvolved) {
      newFactors.push("piiInvolved");
    }

    // Identify resolved risk factors
    const resolvedFactors: string[] = [];
    if (!assessment2.factors.externalSystemAccess && assessment1.factors.externalSystemAccess) {
      resolvedFactors.push("externalSystemAccess");
    }
    if (!assessment2.factors.piiInvolved && assessment1.factors.piiInvolved) {
      resolvedFactors.push("piiInvolved");
    }

    return {
      tierChanged,
      scoreDelta,
      newFactors,
      resolvedFactors,
    };
  }

  /**
   * Validate risk factors
   */
  validateRiskFactors(factors: unknown): { valid: boolean; errors: string[] } {
    try {
      RiskFactorsSchema.parse(factors);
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
}
