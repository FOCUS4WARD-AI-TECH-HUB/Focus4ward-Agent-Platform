import {
  ContentAsset,
  ContentBriefRequest,
  ContentPackageResult,
} from "./content-factory-agent";

/**
 * Drafts channel-specific content from an approved brief. Never publishes —
 * Tier 1 (TIER_1_OBSERVE_DRAFT) means the governed runtime denies any
 * external-action attempt for this agent by policy, not just by convention.
 * In production this would call the AI gateway; for now it returns mock
 * data, matching the maturity of the other agents in this repo.
 */
export class ContentGenerator {
  async generate(request: ContentBriefRequest): Promise<ContentPackageResult> {
    const assets: ContentAsset[] = request.channels.map((channel) =>
      this.draftAsset(request, channel),
    );

    return {
      campaignId: request.campaignId,
      campaignName: request.campaignName,
      assets,
      generatedAt: new Date(),
    };
  }

  private draftAsset(request: ContentBriefRequest, channel: string): ContentAsset {
    return {
      channel,
      headline: `${request.campaignName}: ${channel} draft`,
      draft: `Draft ${channel} asset for "${request.campaignName}" toward objective: ${request.objective}. Pending review — not published.`,
    };
  }

  toEmail(result: ContentPackageResult): { subject: string; body: string } {
    const subject = `${result.campaignName}: ${result.assets.length} draft assets ready for review`;
    const rows = result.assets
      .map((asset) => `<li><strong>${asset.channel}:</strong> ${asset.headline}</li>`)
      .join("");
    const body = `<h1>${result.campaignName} — draft package</h1><ul>${rows}</ul>`;
    return { subject, body };
  }
}
