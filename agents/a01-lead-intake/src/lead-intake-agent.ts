import { z } from "zod";

export const LeadIntakeAgentDefinition = {
  agentId: "a01-lead-intake",
  name: "Lead Intake Agent",
  description: "Processes incoming lead data from various sources, validates information, and routes qualified leads to the appropriate systems",
  version: "1.0.0",
  ownerName: "Josephine",
  escalationOwner: "Rose",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  triggerEventTypes: [
    "lead.submitted",
    "lead.imported",
    "lead.webhook",
    "mailbox.message.received",
  ],
  steps: [
    {
      stepType: "LEAD_VALIDATE",
      description: "Validate lead data structure and required fields",
      requiresApproval: false,
      estimatedDuration: 1000,
    },
    {
      stepType: "LEAD_DEDUPLICATE",
      description: "Check for duplicate leads in the system",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "LEAD_ENRICH",
      description: "Enrich lead data with additional information",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "LEAD_QUALIFY",
      description: "Qualify lead based on business rules",
      requiresApproval: false,
      estimatedDuration: 2000,
    },
    {
      stepType: "LEAD_ROUTE",
      description: "Queue the CONSULTING_CRM assessment for John Smith's in-platform approval",
      requiresApproval: true,
      estimatedDuration: 1500,
    },
    {
      stepType: "LEAD_CONFIRM",
      description: "Confirm successful lead processing",
      requiresApproval: false,
      estimatedDuration: 500,
    },
  ],
  config: {
    validationRules: {
      requiredFields: ["email", "firstName", "lastName", "company"],
      emailFormat: "standard",
      phoneFormat: "optional",
    },
    enrichmentEnabled: true,
    qualificationRules: {
      minCompanySize: 10,
      targetIndustries: ["Technology", "Finance", "Healthcare"],
      targetRegions: ["US", "EU", "APAC"],
    },
    routingRules: {
      enterprise: "CONSULTING_CRM",
      smb: "CONSULTING_CRM",
      selfService: "CONSULTING_CRM",
    },
  },
};

export const LeadDataSchema = z.object({
  leadId: z.string().uuid().optional(),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(50).optional(),
  company: z.string().min(1).max(255),
  companySize: z.number().int().positive().optional(),
  industry: z.string().max(100).optional(),
  region: z.string().max(50).optional(),
  source: z.string().max(100),
  campaign: z.string().max(100).optional(),
  notes: z.string().max(2000).optional(),
  customFields: z.record(z.string(), z.unknown()).optional(),
});

export type LeadData = z.infer<typeof LeadDataSchema>;

export const LeadProcessingResultSchema = z.object({
  leadId: z.string().uuid(),
  status: z.enum(["VALID", "INVALID", "DUPLICATE", "QUALIFIED", "DISQUALIFIED", "ROUTED"]),
  validationErrors: z.array(z.string()).optional(),
  duplicateLeadId: z.string().uuid().optional(),
  qualificationScore: z.number().min(0).max(100).optional(),
  routedTo: z.string().optional(),
  processingTime: z.number().int().nonnegative(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export type LeadProcessingResult = z.infer<typeof LeadProcessingResultSchema>;
