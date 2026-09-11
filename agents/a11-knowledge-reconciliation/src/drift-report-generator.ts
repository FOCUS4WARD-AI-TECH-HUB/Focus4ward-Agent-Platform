import {
  ConflictRecord,
  DriftReportResult,
  ReconciliationRequest,
} from "./knowledge-reconciliation-agent";

/**
 * Scans, compares and clusters document sources. Never deletes, archives or
 * changes an authority class automatically — those require approval per the
 * agent's autonomy boundary; this only reports. In production this would
 * call the Drive and Notion APIs plus a hash/text comparison; for now it
 * returns mock data, matching the maturity of the other agents in this
 * repo.
 */
export class DriftReportGenerator {
  async generate(request: ReconciliationRequest): Promise<DriftReportResult> {
    const conflicts: ConflictRecord[] =
      request.sourceCount > 1
        ? [{ sourceA: "Drive", sourceB: "Notion", conflictType: "drift" }]
        : [];

    return {
      reviewDate: request.reviewDate,
      sourceCount: request.sourceCount,
      conflicts,
      generatedAt: new Date(),
    };
  }

  toEmail(result: DriftReportResult): { subject: string; body: string } {
    const subject = `Knowledge drift report — ${result.reviewDate.toDateString()} (${result.conflicts.length} conflicts)`;
    const rows = result.conflicts
      .map(
        (conflict) =>
          `<li>${conflict.sourceA} vs ${conflict.sourceB}: ${conflict.conflictType}</li>`,
      )
      .join("");
    const body = `<h1>Knowledge drift report</h1><p>${result.sourceCount} sources scanned.</p><ul>${rows}</ul>`;
    return { subject, body };
  }
}
