import { LeadData, LeadIntakeAgentDefinition, LeadDataSchema } from "./lead-intake-agent";
import { z } from "zod";

export class LeadValidator {
  /**
   * Validate lead data against schema and business rules
   */
  validateLead(leadData: unknown): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Schema validation
    try {
      LeadDataSchema.parse(leadData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        errors.push(...error.issues.map(e => `${e.path.join('.')}: ${e.message}`));
      }
    }

    if (errors.length > 0) {
      return { valid: false, errors };
    }

    // Business rule validation
    const businessErrors = this.validateBusinessRules(leadData as LeadData);
    errors.push(...businessErrors);

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Validate business rules for lead data
   */
  private validateBusinessRules(leadData: LeadData): string[] {
    const errors: string[] = [];
    const rules = LeadIntakeAgentDefinition.config.validationRules;

    // Check required fields
    for (const field of rules.requiredFields) {
      if (!(field in leadData) || leadData[field as keyof LeadData] === undefined) {
        errors.push(`Required field ${field} is missing`);
      }
    }

    // Email format validation
    if (rules.emailFormat === "standard") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(leadData.email)) {
        errors.push("Invalid email format");
      }
    }

    // Phone format validation (if provided)
    if (leadData.phone && rules.phoneFormat === "standard") {
      const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
      if (!phoneRegex.test(leadData.phone)) {
        errors.push("Invalid phone format");
      }
    }

    // Company name validation
    if (leadData.company.length < 2) {
      errors.push("Company name must be at least 2 characters");
    }

    return errors;
  }

  /**
   * Validate lead data for enrichment
   */
  validateForEnrichment(leadData: LeadData): {
    canEnrich: boolean;
    missingFields: string[];
  } {
    const missingFields: string[] = [];

    if (!leadData.company) missingFields.push("company");
    if (!leadData.industry) missingFields.push("industry");
    if (!leadData.region) missingFields.push("region");

    return {
      canEnrich: missingFields.length <= 1,
      missingFields,
    };
  }

  /**
   * Validate lead data for qualification
   */
  validateForQualification(leadData: LeadData): {
    canQualify: boolean;
    missingFields: string[];
  } {
    const missingFields: string[] = [];

    if (!leadData.companySize) missingFields.push("companySize");
    if (!leadData.industry) missingFields.push("industry");
    if (!leadData.region) missingFields.push("region");

    return {
      canQualify: missingFields.length === 0,
      missingFields,
    };
  }

  /**
   * Sanitize lead data
   */
  sanitizeLead(leadData: LeadData): LeadData {
    const sanitized = { ...leadData };

    // Trim string fields
    if (sanitized.firstName) sanitized.firstName = sanitized.firstName.trim();
    if (sanitized.lastName) sanitized.lastName = sanitized.lastName.trim();
    if (sanitized.email) sanitized.email = sanitized.email.trim().toLowerCase();
    if (sanitized.company) sanitized.company = sanitized.company.trim();
    if (sanitized.industry) sanitized.industry = sanitized.industry.trim();
    if (sanitized.region) sanitized.region = sanitized.region.trim();
    if (sanitized.source) sanitized.source = sanitized.source.trim();

    // Remove null values
    Object.keys(sanitized).forEach(key => {
      if (sanitized[key as keyof LeadData] === null) {
        delete sanitized[key as keyof LeadData];
      }
    });

    return sanitized;
  }

  /**
   * Validate lead routing configuration
   */
  validateRoutingConfig(config: typeof LeadIntakeAgentDefinition.config.routingRules): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!config.enterprise) errors.push("Enterprise routing destination is required");
    if (!config.smb) errors.push("SMB routing destination is required");
    if (!config.selfService) errors.push("Self-service routing destination is required");

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
