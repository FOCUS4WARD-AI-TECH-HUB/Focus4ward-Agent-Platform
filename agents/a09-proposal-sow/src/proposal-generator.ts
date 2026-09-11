import { ProposalRequest, ProposalResult } from "./proposal-sow-agent";

/**
 * Assembles a proposal/SOW draft from already-approved components only.
 * Never invents terms, changes price, or issues/signs a document — Tier 4
 * (TIER_4_MONEY_CONTRACT_LEGAL) means the governed runtime always escalates
 * this agent's runs for administrator sign-off rather than auto-approving,
 * per its autonomy boundary. In production this would read the approved
 * scope/price book/clause library; for now it returns mock data, matching
 * the maturity of the other agents in this repo.
 */
export class ProposalGenerator {
  async generate(request: ProposalRequest): Promise<ProposalResult> {
    return {
      opportunityId: request.opportunityId,
      accountName: request.accountName,
      approvedScopeVersion: request.approvedScopeVersion,
      priceBookVersion: request.priceBookVersion,
      deliverables: ["Discovery summary", "Scope of work", "Pricing schedule", "Terms and conditions"],
      generatedAt: new Date(),
    };
  }

  toEmail(result: ProposalResult): { subject: string; body: string } {
    const subject = `${result.accountName}: proposal draft assembled (scope ${result.approvedScopeVersion})`;
    const rows = result.deliverables.map((item) => `<li>${item}</li>`).join("");
    const body = `<h1>${result.accountName} — proposal draft</h1><p>Not issued. Requires approval.</p><ul>${rows}</ul>`;
    return { subject, body };
  }
}
