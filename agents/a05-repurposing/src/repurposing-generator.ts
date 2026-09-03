import {
  RecordingRequest,
  RepurposedItem,
  RepurposingResult,
  RepurposingAgentDefinition,
} from "./repurposing-agent";

/**
 * Drafts a repurposing package from a recording. Refuses to process a
 * recording without confirmed consent — "Consent validation is mandatory"
 * per the agent's autonomy boundary. In production this would call a
 * transcription provider and the AI gateway; for now it returns mock data,
 * matching the maturity of the other agents in this repo.
 */
export class RepurposingGenerator {
  async generate(request: RecordingRequest): Promise<RepurposingResult> {
    if (!request.consentConfirmed) {
      return {
        recordingId: request.recordingId,
        title: request.title,
        consentConfirmed: false,
        items: [],
        generatedAt: new Date(),
      };
    }

    const items: RepurposedItem[] = RepurposingAgentDefinition.config.outputTypes.map(
      (outputType) => this.draftItem(request, outputType),
    );

    return {
      recordingId: request.recordingId,
      title: request.title,
      consentConfirmed: true,
      items,
      generatedAt: new Date(),
    };
  }

  private draftItem(request: RecordingRequest, outputType: string): RepurposedItem {
    return {
      outputType,
      title: `${request.title} — ${outputType}`,
      summary: `Draft ${outputType} derived from a ${request.durationMinutes}-minute recording. Pending review — not published.`,
    };
  }

  toEmail(result: RepurposingResult): { subject: string; body: string } {
    if (!result.consentConfirmed) {
      return {
        subject: `${result.title}: repurposing blocked — consent not confirmed`,
        body: `<p>Recording ${result.recordingId} has no confirmed consent/usage-rights metadata. No draft was created.</p>`,
      };
    }
    const subject = `${result.title}: ${result.items.length} repurposed drafts ready`;
    const rows = result.items
      .map((item) => `<li><strong>${item.outputType}:</strong> ${item.title}</li>`)
      .join("");
    const body = `<h1>${result.title} — repurposing package</h1><ul>${rows}</ul>`;
    return { subject, body };
  }
}
