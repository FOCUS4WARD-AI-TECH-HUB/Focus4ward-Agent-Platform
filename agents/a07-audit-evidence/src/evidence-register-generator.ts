import {
  AuditRegisterResult,
  EngagementRequest,
  EvidenceGap,
} from "./audit-evidence-agent";

const CONTROLS = ["Access", "Change management", "Data retention", "Incident response"];

/**
 * Builds an evidence register and completeness-gap list. Never assigns a
 * final rating or infers missing evidence as a failure — those require
 * auditor judgment per the agent's autonomy boundary. In production this
 * would read a scoped Drive engagement folder and a document parser; for
 * now it returns mock data, matching the maturity of the other agents in
 * this repo.
 */
export class EvidenceRegisterGenerator {
  async generate(request: EngagementRequest): Promise<AuditRegisterResult> {
    const gaps: EvidenceGap[] = CONTROLS.map((control, index) =>
      this.gapFor(control, index, request.evidenceCount),
    );

    return {
      engagementId: request.engagementId,
      clientName: request.clientName,
      evidenceCount: request.evidenceCount,
      gaps,
      generatedAt: new Date(),
    };
  }

  private gapFor(control: string, index: number, evidenceCount: number): EvidenceGap {
    if (evidenceCount === 0) {
      return { control, status: "missing" };
    }
    const status: EvidenceGap["status"] = index % 3 === 0 ? "partial" : "complete";
    return { control, status };
  }

  toEmail(result: AuditRegisterResult): { subject: string; body: string } {
    const openGaps = result.gaps.filter((gap) => gap.status !== "complete");
    const subject = `${result.clientName}: evidence register (${openGaps.length} open gaps)`;
    const rows = result.gaps
      .map((gap) => `<li><strong>${gap.control}:</strong> ${gap.status}</li>`)
      .join("");
    const body = `<h1>${result.clientName} — evidence register</h1><p>${result.evidenceCount} items inventoried.</p><ul>${rows}</ul>`;
    return { subject, body };
  }
}
