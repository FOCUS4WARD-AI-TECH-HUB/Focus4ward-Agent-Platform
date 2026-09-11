import type { Connector, ConnectorAction, ConnectorConfig, ConnectorResult } from "@f4w/connector-sdk";

export const CONSULTING_CRM = "CONSULTING_CRM";
export const DAILY_ASSIGNMENTS = "DAILY_ASSIGNMENTS";
export const DAILY_ACTIONS = "DAILY_ACTIONS";
export const CALENDAR_LIVE = "CALENDAR_LIVE";
export const FIN_FORECAST = "FIN_FORECAST";
export const CASH_13_WEEK = "CASH_13_WEEK";
export const CAMPAIGNS = "CAMPAIGNS";
export const STAFF_DIRECTORY = "STAFF_DIRECTORY";
export const INBOX_SIGNALS = "INBOX_SIGNALS";
export const DOCUMENT_INDEX = "DOCUMENT_INDEX";

/** Every workbook this connector is scoped to address. Adding a workbook for a new agent means adding one entry here. */
export const KNOWN_WORKBOOKS = [
  CONSULTING_CRM,
  DAILY_ASSIGNMENTS,
  DAILY_ACTIONS,
  CALENDAR_LIVE,
  FIN_FORECAST,
  CASH_13_WEEK,
  CAMPAIGNS,
  STAFF_DIRECTORY,
  INBOX_SIGNALS,
  DOCUMENT_INDEX,
] as const;

export type WorkbookName = (typeof KNOWN_WORKBOOKS)[number];

/** Provider-specific workbook clients live behind this narrow, auditable port. */
export interface WorkbookClient {
  appendRow(input: { workbook: WorkbookName; worksheet: string; values: Record<string, unknown>; idempotencyKey: string }): Promise<{ rowId: string }>;
  /** Read-only: every row currently in a workbook. No filtering/pagination — these are small operational tabs, not transaction logs. */
  readRows(input: { workbook: WorkbookName }): Promise<{ rows: Record<string, unknown>[] }>;
  verify(): Promise<true>;
}

export class WorkbookConnector implements Connector {
  constructor(private readonly client: WorkbookClient) {}
  getName(): string { return "workbook-gateway"; }
  getProvider(): string { return "workbook"; }
  validateConfig(config: unknown): { valid: boolean; errors: string[] } {
    const candidate = config as Partial<ConnectorConfig> | undefined;
    const workbook = candidate?.config?.workbook;
    return typeof workbook === "string" && (KNOWN_WORKBOOKS as readonly string[]).includes(workbook)
      ? { valid: true, errors: [] }
      : { valid: false, errors: [`config.config.workbook must be one of ${KNOWN_WORKBOOKS.join(", ")}`] };
  }
  async testConnection(config: ConnectorConfig): Promise<{ success: boolean; message: string }> {
    const valid = this.validateConfig(config);
    if (!valid.valid) return { success: false, message: valid.errors.join(", ") };
    try { await this.client.verify(); return { success: true, message: "Workbook access verified" }; }
    catch (error) { return { success: false, message: error instanceof Error ? error.message : String(error) }; }
  }
  async executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult> {
    const start = Date.now();
    const valid = this.validateConfig(config);
    if (!valid.valid) return failure(`Invalid connector config: ${valid.errors.join(", ")}`, start);
    const workbook = config.config.workbook as WorkbookName;

    if (action.operation === "append_lead_assessment") {
      const assessment = action.parameters.assessment;
      if (!assessment || typeof assessment !== "object" || Array.isArray(assessment)) return failure("Action parameters must include an assessment object", start);
      try {
        const row = await this.client.appendRow({ workbook, worksheet: "Lead Assessments", values: assessment as Record<string, unknown>, idempotencyKey: action.idempotencyKey });
        return { success: true, data: { rowId: row.rowId }, executionTime: Date.now() - start };
      } catch (error) { return failure(error instanceof Error ? error.message : String(error), start); }
    }

    if (action.operation === "read_rows") {
      try {
        const { rows } = await this.client.readRows({ workbook });
        return { success: true, data: { rows }, executionTime: Date.now() - start };
      } catch (error) { return failure(error instanceof Error ? error.message : String(error), start); }
    }

    if (action.operation === "append_row") {
      const values = action.parameters.values;
      const worksheet = action.parameters.worksheet;
      if (!values || typeof values !== "object" || Array.isArray(values)) return failure("Action parameters must include a values object", start);
      if (typeof worksheet !== "string" || !worksheet) return failure("Action parameters must include worksheet", start);
      try {
        const row = await this.client.appendRow({ workbook, worksheet, values: values as Record<string, unknown>, idempotencyKey: action.idempotencyKey });
        return { success: true, data: { rowId: row.rowId }, executionTime: Date.now() - start };
      } catch (error) { return failure(error instanceof Error ? error.message : String(error), start); }
    }

    return failure(`Unsupported operation: ${action.operation}`, start);
  }
  getSupportedOperations(): string[] { return ["append_lead_assessment", "read_rows", "append_row"]; }
  getActionSchema(operation: string): object {
    if (operation === "append_lead_assessment") return { type: "object", required: ["assessment"], properties: { assessment: { type: "object" } } };
    if (operation === "read_rows") return { type: "object", properties: {} };
    if (operation === "append_row") return { type: "object", required: ["worksheet", "values"], properties: { worksheet: { type: "string" }, values: { type: "object" } } };
    return {};
  }
  isIdempotent(): boolean { return true; }
  getRetryPolicy(): { maxAttempts: number; backoffMs: number } { return { maxAttempts: 3, backoffMs: 500 }; }
}
function failure(error: string, start: number): ConnectorResult { return { success: false, error, executionTime: Date.now() - start }; }
