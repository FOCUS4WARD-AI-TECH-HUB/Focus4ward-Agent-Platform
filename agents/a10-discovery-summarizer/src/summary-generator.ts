import { DiscoveryRequest, DiscoverySummaryResult } from "./discovery-summarizer-agent";

/**
 * Summarizes a discovery call transcript. The summary may influence scope
 * but is never treated as a binding commitment — per the agent's autonomy
 * boundary, any CRM patch it proposes still requires human approval. In
 * production this would read the Zoom transcript/notes connector; for now
 * it returns mock data, matching the maturity of the other agents in this
 * repo.
 */
export class SummaryGenerator {
  async generate(request: DiscoveryRequest): Promise<DiscoverySummaryResult> {
    return {
      opportunityId: request.opportunityId,
      accountName: request.accountName,
      problemStatement: `${request.accountName} is evaluating a governed automation platform to reduce manual review effort.`,
      scopeHypotheses: [
        "Automate first-pass triage with human approval gates",
        "Integrate with existing CRM and mailbox systems",
      ],
      openQuestions: [
        "What is the target go-live date?",
        "Who holds budget authority for this initiative?",
      ],
      generatedAt: new Date(),
    };
  }

  toEmail(result: DiscoverySummaryResult): { subject: string; body: string } {
    const subject = `${result.accountName}: discovery summary ready`;
    const hypotheses = result.scopeHypotheses.map((item) => `<li>${item}</li>`).join("");
    const questions = result.openQuestions.map((item) => `<li>${item}</li>`).join("");
    const body =
      `<h1>${result.accountName} — discovery summary</h1>` +
      `<p>${result.problemStatement}</p>` +
      `<h2>Scope hypotheses</h2><ul>${hypotheses}</ul>` +
      `<h2>Open questions</h2><ul>${questions}</ul>`;
    return { subject, body };
  }
}
