import type { Connector, ConnectorAction, ConnectorConfig, ConnectorResult } from "@f4w/connector-sdk";
declare const fetch: (input: string, init: { headers: Record<string, string> }) => Promise<{ status: number; json(): Promise<unknown> }>;
const API = "https://api.zoom.us/v2";
export interface ZoomHttpClient { get(url: string, accessToken: string): Promise<{ status: number; body: unknown }>; }
export class FetchZoomHttpClient implements ZoomHttpClient { async get(url: string, accessToken: string) { const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } }); return { status: response.status, body: await response.json() as unknown }; } }
/** Read-only Zoom connector for recordings and transcripts; no meeting or participant mutation APIs are exposed. */
export class ZoomConnector implements Connector {
  constructor(private readonly http: ZoomHttpClient = new FetchZoomHttpClient()) {}
  getName() { return "zoom"; } getProvider() { return "zoom"; }
  validateConfig(config: unknown) { const value = config as Partial<ConnectorConfig> | undefined; const errors: string[] = []; if (typeof value?.credentials?.accessToken !== "string" || !value.credentials.accessToken) errors.push("credentials.accessToken is required"); if (value?.config?.readOnly !== true) errors.push("config.readOnly must be true"); return { valid: !errors.length, errors }; }
  async testConnection(config: ConnectorConfig) { const valid = this.validateConfig(config); if (!valid.valid) return { success: false, message: valid.errors.join(", ") }; const response = await this.http.get(`${API}/users/me`, String(config.credentials.accessToken)); return response.status < 300 ? { success: true, message: "Zoom read access verified" } : { success: false, message: `Zoom returned ${response.status}` }; }
  async executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult> {
    const start = Date.now(); const valid = this.validateConfig(config); if (!valid.valid) return fail(valid.errors.join(", "), start);
    if (!(["get_recording", "get_transcript"] as string[]).includes(action.operation)) return fail(`Unsupported operation: ${action.operation}`, start);
    const meetingId = typeof action.parameters.meetingId === "string" ? action.parameters.meetingId : action.target;
    try { const response = await this.http.get(`${API}/meetings/${encodeURIComponent(meetingId)}/recordings`, String(config.credentials.accessToken)); if (response.status >= 300) return fail(`Zoom returned ${response.status}`, start); return { success: true, data: { recording: response.body, requested: action.operation }, executionTime: Date.now() - start }; } catch (error) { return fail(error instanceof Error ? error.message : String(error), start); }
  }
  getSupportedOperations() { return ["get_recording", "get_transcript"]; } getActionSchema() { return { type: "object", properties: { meetingId: { type: "string" } } }; } isIdempotent() { return true; } getRetryPolicy() { return { maxAttempts: 3, backoffMs: 500 }; }
}
function fail(error: string, start: number): ConnectorResult { return { success: false, error, executionTime: Date.now() - start }; }
