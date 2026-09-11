import { randomUUID } from "node:crypto";
import type { WorkbookClient, WorkbookName } from "./workbook-connector";

export interface WorkbookRow {
  rowId: string;
  workbook: WorkbookName;
  worksheet: string;
  values: Record<string, unknown>;
  idempotencyKey: string;
  appendedAt: Date;
}

/**
 * Dev-safe stand-in for every real workbook backend this platform reads or
 * writes (CONSULTING_CRM, DAILY_ASSIGNMENTS, DAILY_ACTIONS, CALENDAR_LIVE,
 * FIN_FORECAST, CASH_13_WEEK, CAMPAIGNS). No production workbook provider
 * (Google Sheets, Excel Online, Airtable, ...) has been chosen yet — see
 * docs/architecture/specification-conformance.md's unresolved decision
 * gates. Starts empty for every workbook: an agent reading from here before
 * anything has been seeded correctly sees "no rows," not fabricated data —
 * that honesty is the point, not a gap. Appends are idempotent by
 * idempotencyKey, so a run that retries a write does not create a
 * duplicate row. Swap in a real client once a provider is chosen by
 * implementing WorkbookClient; no orchestration code needs to change.
 */
export class InMemoryWorkbookClient implements WorkbookClient {
  private readonly rows: WorkbookRow[] = [];
  private readonly byIdempotencyKey = new Map<string, WorkbookRow>();

  async appendRow(input: {
    workbook: WorkbookName;
    worksheet: string;
    values: Record<string, unknown>;
    idempotencyKey: string;
  }): Promise<{ rowId: string }> {
    const existing = this.byIdempotencyKey.get(input.idempotencyKey);
    if (existing) {
      return { rowId: existing.rowId };
    }

    const row: WorkbookRow = {
      rowId: randomUUID(),
      workbook: input.workbook,
      worksheet: input.worksheet,
      values: input.values,
      idempotencyKey: input.idempotencyKey,
      appendedAt: new Date(),
    };
    this.rows.push(row);
    this.byIdempotencyKey.set(input.idempotencyKey, row);
    return { rowId: row.rowId };
  }

  async readRows(input: { workbook: WorkbookName }): Promise<{ rows: Record<string, unknown>[] }> {
    return { rows: this.rows.filter((row) => row.workbook === input.workbook).map((row) => row.values) };
  }

  async verify(): Promise<true> {
    return true;
  }

  /**
   * Dev/test seeding only — the real provider will be populated by whoever
   * owns that workbook, not by this client. Replaces any rows already
   * seeded for the workbook rather than appending to them, so re-seeding in
   * a test is idempotent.
   */
  seedRows(workbook: WorkbookName, worksheet: string, values: Record<string, unknown>[]): void {
    for (let index = this.rows.length - 1; index >= 0; index -= 1) {
      if (this.rows[index]?.workbook === workbook) {
        this.rows.splice(index, 1);
      }
    }
    for (const [index, value] of values.entries()) {
      const row: WorkbookRow = {
        rowId: randomUUID(),
        workbook,
        worksheet,
        values: value,
        idempotencyKey: `seed:${workbook}:${index}`,
        appendedAt: new Date(),
      };
      this.rows.push(row);
      this.byIdempotencyKey.set(row.idempotencyKey, row);
    }
  }

  /** Dev/test inspection only; the real provider will not expose this shape. */
  getRows(workbook?: WorkbookName): WorkbookRow[] {
    return workbook ? this.rows.filter((row) => row.workbook === workbook) : [...this.rows];
  }
}
