import type { Connector, ConnectorAction, ConnectorConfig, ConnectorResult } from "@f4w/connector-sdk";

declare const fetch: (input: string, init: { headers: Record<string, string> }) => Promise<{ status: number; json(): Promise<unknown> }>;

const API = "https://www.googleapis.com/drive/v3";
export interface DriveHttpClient { get(url: string, accessToken: string): Promise<{ status: number; body: unknown }>; }
export class FetchDriveHttpClient implements DriveHttpClient {
  async get(url: string, accessToken: string) { const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } }); return { status: response.status, body: await response.json() as unknown }; }
}
/** Read-only Google Drive connector. It never uploads, changes sharing, or deletes files. */
export class GoogleDriveConnector implements Connector {
  constructor(private readonly http: DriveHttpClient = new FetchDriveHttpClient()) {}
  getName() { return "google-drive"; } getProvider() { return "google-drive"; }
  validateConfig(config: unknown) { const value = config as Partial<ConnectorConfig> | undefined; const errors: string[] = []; if (typeof value?.credentials?.accessToken !== "string" || !value.credentials.accessToken) errors.push("credentials.accessToken is required"); if (value?.config?.readOnly !== true) errors.push("config.readOnly must be true"); return { valid: !errors.length, errors }; }
  async testConnection(config: ConnectorConfig) { const valid = this.validateConfig(config); if (!valid.valid) return { success: false, message: valid.errors.join(", ") }; const response = await this.http.get(`${API}/about?fields=user`, String(config.credentials.accessToken)); return response.status < 300 ? { success: true, message: "Google Drive read access verified" } : { success: false, message: `Google Drive returned ${response.status}` }; }
  async executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult> {
    const start = Date.now(); const valid = this.validateConfig(config); if (!valid.valid) return fail(valid.errors.join(", "), start);
    if (!(["get_file_metadata", "download_text", "list_folder"] as string[]).includes(action.operation)) return fail(`Unsupported operation: ${action.operation}`, start);
    const id = typeof action.parameters.fileId === "string" ? action.parameters.fileId : action.target;
    const url = action.operation === "list_folder" ? `${API}/files?q='${encodeURIComponent(id)}'+in+parents&fields=files(id,name,mimeType,modifiedTime)` : action.operation === "download_text" ? `${API}/files/${encodeURIComponent(id)}?alt=media` : `${API}/files/${encodeURIComponent(id)}?fields=id,name,mimeType,modifiedTime,description,webViewLink`;
    try { const response = await this.http.get(url, String(config.credentials.accessToken)); return response.status < 300 ? { success: true, data: { payload: response.body }, executionTime: Date.now() - start } : fail(`Google Drive returned ${response.status}`, start); } catch (error) { return fail(error instanceof Error ? error.message : String(error), start); }
  }
  getSupportedOperations() { return ["get_file_metadata", "download_text", "list_folder"]; } getActionSchema() { return { type: "object", properties: { fileId: { type: "string" } } }; } isIdempotent() { return true; } getRetryPolicy() { return { maxAttempts: 3, backoffMs: 500 }; }
}
function fail(error: string, start: number): ConnectorResult { return { success: false, error, executionTime: Date.now() - start }; }
