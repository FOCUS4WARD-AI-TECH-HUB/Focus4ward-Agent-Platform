import {
  PipelineDigestRequest,
  PipelineDigestResult,
  Recommendation,
  NextBestActionAgentDefinition,
} from "./next-best-action-agent";

const ACTIONS = [
  "Send discovery follow-up",
  "Schedule proposal review",
  "Confirm stakeholder availability",
  "Request budget confirmation",
];

/**
 * Recommends next-best-actions across the active pipeline. In production
 * this would read CONSULTING_CRM and prior meeting notes; for now it
 * returns mock data, matching the maturity of the other agents in this repo.
 */
export class DigestGenerator {
  async generate(request: PipelineDigestRequest): Promise<PipelineDigestResult> {
    const count = Math.min(
      request.opportunityCount,
      NextBestActionAgentDefinition.config.maxRecommendationsPerDigest,
    );
    const recommendations: Recommendation[] = Array.from(
      { length: count },
      (_, index) => this.recommend(index),
    );

    return {
      date: request.date,
      opportunityCount: request.opportunityCount,
      recommendations,
      generatedAt: new Date(),
    };
  }

  private recommend(index: number): Recommendation {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3);

    return {
      opportunityId: `opp-${index + 1}`,
      accountName: `Account ${index + 1}`,
      recommendedAction: ACTIONS[index % ACTIONS.length] ?? ACTIONS[0]!,
      dueDate,
      confidence: 0.6 + (index % 4) * 0.1,
      missingInformation: index % 3 === 0 ? ["budget_confirmed"] : [],
    };
  }

  toEmail(result: PipelineDigestResult): { subject: string; body: string } {
    const subject = `Pipeline digest for ${result.date.toDateString()} (${result.recommendations.length} recommendations)`;
    const rows = result.recommendations
      .map(
        (rec) =>
          `<li><strong>${rec.accountName}:</strong> ${rec.recommendedAction} (due ${rec.dueDate.toDateString()}, confidence ${(rec.confidence * 100).toFixed(0)}%)</li>`,
      )
      .join("");
    const body = `<h1>Pipeline digest</h1><p>${result.opportunityCount} active opportunities.</p><ul>${rows}</ul>`;
    return { subject, body };
  }
}
