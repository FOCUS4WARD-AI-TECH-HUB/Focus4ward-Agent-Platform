import { SyncRequest, SyncResult } from "./notion-sync-agent";

/**
 * Computes a one-way workbook-to-Notion sync plan. Writeback is deny-by-
 * default per the agent's autonomy boundary — no destination system exists
 * in this repo, so this never performs a real Notion call; it only reports
 * what a sync run would do. In production this would call the Notion API
 * and a schema mapper; for now it returns mock data, matching the maturity
 * of the other agents in this repo.
 */
export class SyncGenerator {
  async generate(request: SyncRequest): Promise<SyncResult> {
    const rejectedWriteback = Math.round(request.recordCount * 0.02);

    return {
      runDate: request.runDate,
      recordCount: request.recordCount,
      upserted: request.recordCount - rejectedWriteback,
      rejectedWriteback,
      generatedAt: new Date(),
    };
  }

  toEmail(result: SyncResult): { subject: string; body: string } {
    const subject = `Notion sync — ${result.runDate.toDateString()} (${result.upserted} upserted, ${result.rejectedWriteback} rejected)`;
    const body =
      `<h1>Notion sync plan</h1>` +
      `<p>${result.recordCount} records evaluated, ${result.upserted} would upsert, ${result.rejectedWriteback} rejected by the writeback allowlist.</p>`;
    return { subject, body };
  }
}
