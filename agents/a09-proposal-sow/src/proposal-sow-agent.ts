import { z } from "zod";

export const ProposalSowAgentDefinition = {
  agentId: "a09-proposal-sow",
  name: "Proposal & SOW Agent",
  description:
    "Drafts a proposal and statement of work from an approved scope, price book and terms while preserving legal, pricing and release authority",
  version: "1.0.0",
  maturity: "BUILD",
  enabledForIssuance: false,
  ownerName: "Consulting Team",
  escalationOwner: "Consulting Team Lead",
  riskTier: "TIER_4_MONEY_CONTRACT_LEGAL",
  triggerEventTypes: ["crm.opportunity.stage.proposal"],
  steps: [
    {
      stepType: "PROPOSAL_ASSEMBLE",
      description: "Assemble the proposal draft from approved scope, pricing and clauses",
      requiresApproval: false,
      estimatedDuration: 3000,
    },
    {
      stepType: "PROPOSAL_APPROVAL_PACKET",
      description: "Assemble the approval packet — never issues or signs automatically",
      requiresApproval: true,
      estimatedDuration: 1000,
    },
  ],
  config: {
    requiresLegalSignOff: true,
    // Two distinct approval records are required before an issuance action
    // can ever be enabled. Draft assembly remains separate from issuance.
    requiredApprovals: [
      { approver: "Enock", role: "legal-reviewer", purpose: "legal sign-off" },
      { approver: "Terry", role: "commercial-approver", purpose: "commercial approval" },
    ],
    issuanceAllowed: false,
  },
};

export const ProposalRequestSchema = z.object({
  opportunityId: z.string().min(1).max(255),
  accountName: z.string().min(1).max(255),
  approvedScopeVersion: z.string().min(1).max(50),
  priceBookVersion: z.string().min(1).max(50),
});

export type ProposalRequest = z.infer<typeof ProposalRequestSchema>;

export const ProposalResultSchema = z.object({
  opportunityId: z.string(),
  accountName: z.string(),
  approvedScopeVersion: z.string(),
  priceBookVersion: z.string(),
  deliverables: z.array(z.string()),
  generatedAt: z.coerce.date(),
});

export type ProposalResult = z.infer<typeof ProposalResultSchema>;
