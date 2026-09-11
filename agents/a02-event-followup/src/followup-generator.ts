import {
  EventFollowupRequest,
  EventFollowupResult,
} from "./event-followup-agent";

/**
 * Drafts an event follow-up sequence step. In production this would read the
 * approved registration list, CAMPAIGNS offer/CTA and suppression rules; for
 * now it returns mock data, matching the maturity of the other agents in
 * this repo (see agents/a12-daily-brief/src/brief-generator.ts).
 */
export class FollowupGenerator {
  async generate(request: EventFollowupRequest): Promise<EventFollowupResult> {
    const suppressedCount = this.estimateSuppressed(request.registrantCount);

    return {
      eventId: request.eventId,
      eventName: request.eventName,
      sequenceStep: request.sequenceStep,
      registrantCount: request.registrantCount,
      suppressedCount,
      ctaUrl: `https://focus4ward.ai/events/${request.eventId}`,
      generatedAt: new Date(),
    };
  }

  private estimateSuppressed(registrantCount: number): number {
    return Math.round(registrantCount * 0.05);
  }

  toEmail(result: EventFollowupResult): { subject: string; body: string } {
    const subject = `${result.eventName}: ${result.sequenceStep.replace(/_/g, " ")} ready to send`;
    const body =
      `<h1>${result.eventName}</h1>` +
      `<p>Sequence step: <strong>${result.sequenceStep}</strong></p>` +
      `<p>Segment size: ${result.registrantCount} (${result.suppressedCount} suppressed)</p>` +
      `<p>CTA: <a href="${result.ctaUrl}">${result.ctaUrl}</a></p>`;
    return { subject, body };
  }
}
