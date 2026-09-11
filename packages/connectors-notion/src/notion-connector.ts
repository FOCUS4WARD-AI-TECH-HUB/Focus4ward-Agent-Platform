import type { Connector, ConnectorAction, ConnectorConfig, ConnectorResult } from "@f4w/connector-sdk";

declare const fetch: (input: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{ status: number; json(): Promise<unknown> }>;

const API = "https://api.notion.com/v1";
export interface NotionHttpClient { post(url: string, token: string, body: unknown): Promise<{ status: number; body: unknown }>; }
export class FetchNotionHttpClient implements NotionHttpClient {
  async post(url: string, token: string, body: unknown) { const response = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Notion-Version": "2022-06-28", "content-type": "application/json" }, body: JSON.stringify(body) }); return { status: response.status, body: await response.json() as unknown }; }
}
/** Read-only Notion access for reconciliation. It deliberately has no page/database mutation operations. */
export class NotionConnector implements Connector {
  constructor(private readonly http: NotionHttpClient = new FetchNotionHttpClient()) {}
  getName() { return "notion"; } getProvider() { return "notion"; }
  validateConfig(config: unknown) { const value = config as Partial<ConnectorConfig> | undefined; const errors: string[] = []; if (typeof value?.credentials?.accessToken !== "string" || !value.credentials.accessToken) errors.push("credentials.accessToken is required"); if (value?.config?.readOnly !== true) errors.push("config.readOnly must be true"); return { valid: errors.length === 0, errors }; }
  async testConnection(config: ConnectorConfig) { const valid = this.validateConfig(config); if (!valid.valid) return { success: false, message: valid.errors.join(", ") }; const response = await this.http.post(`${API}/search`, String(config.credentials.accessToken), { page_size: 1 }); return response.status < 300 ? { success: true, message: "Notion read access verified" } : { success: false, message: `Notion returned ${response.status}` }; }
  async executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult> { const start = Date.now(); const valid = this.validateConfig(config); if (!valid.valid) return fail(valid.errors.join(", "), start); if (action.operation !== "query_database") return fail(`Unsupported operation: ${action.operation}`, start); const databaseId = typeof action.parameters.databaseId === "string" ? action.parameters.databaseId : action.target; try { const response = await this.http.post(`${API}/databases/${encodeURIComponent(databaseId)}/query`, String(config.credentials.accessToken), { page_size: 100 }); return response.status < 300 ? { success: true, data: { results: response.body }, executionTime: Date.now() - start } : fail(`Notion returned ${response.status}`, start); } catch (error) { return fail(error instanceof Error ? error.message : String(error), start); } }
  getSupportedOperations() { return ["query_database"]; } getActionSchema() { return { type: "object", properties: { databaseId: { type: "string" } } }; } isIdempotent() { return true; } getRetryPolicy() { return { maxAttempts: 3, backoffMs: 500 }; }
}
function fail(error: string, start: number): ConnectorResult { return { success: false, error, executionTime: Date.now() - start }; }
