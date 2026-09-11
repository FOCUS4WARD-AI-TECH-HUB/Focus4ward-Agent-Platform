import "server-only";
import {
  ApiErrorSchema,
  AgentCatalogResponseSchema,
  AgentRiskTierSchema,
  OperationsOverviewResponseSchema,
  RunDetailResponseSchema,
  RunListResponseSchema,
  SystemStatusResponseSchema,
  type AgentCatalogResponse,
  type OperationsOverviewResponse,
  type RunDetailResponse,
  type RunListResponse,
  type SystemStatusResponse,
} from "@f4w/contracts";
import { z } from "zod";
import { getConsoleIdentity } from "./identity";
import { requireServerEnvironment } from "./environment";

export class ConsoleApiError extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
    readonly code: string,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = "ConsoleApiError";
  }
}

export async function getOverview(
  window: "24h" | "7d" | "30d",
): Promise<OperationsOverviewResponse> {
  return apiGet(
    `/v1/operations/overview?window=${window}`,
    OperationsOverviewResponseSchema,
  );
}

export async function getRuns(
  searchParams: URLSearchParams,
): Promise<RunListResponse> {
  return apiGet(`/v1/runs?${searchParams.toString()}`, RunListResponseSchema);
}

export async function getRun(runId: string): Promise<RunDetailResponse> {
  return apiGet(
    `/v1/runs/${encodeURIComponent(runId)}`,
    RunDetailResponseSchema,
  );
}

export async function getAgentCatalog(): Promise<AgentCatalogResponse> {
  return apiGet("/v1/agents", AgentCatalogResponseSchema);
}

export async function getSystemStatus(
  window: "24h" | "7d" | "30d" = "24h",
): Promise<SystemStatusResponse> {
  return apiGet(
    `/v1/operations/system-status?window=${window}`,
    SystemStatusResponseSchema,
  );
}

export async function getApiStatus(): Promise<"operational" | "offline"> {
  try {
    const response = await fetch(
      new URL("/v1/health/live", requireServerEnvironment("API_BASE_URL")),
      { cache: "no-store", signal: AbortSignal.timeout(2_500) },
    );
    return response.ok ? "operational" : "offline";
  } catch {
    return "offline";
  }
}

const ApprovalDecisionResultSchema = z.object({
  approvalId: z.uuid(),
  decision: z.enum(["APPROVED", "REJECTED"]),
});

const PendingApprovalSchema = z.object({
  approvalId: z.uuid(),
  runId: z.uuid(),
  riskTier: AgentRiskTierSchema,
  reason: z.string(),
  requiredRole: z.string().nullable(),
  expiresAt: z.string(),
  createdAt: z.string(),
});

export async function getPendingApprovals() {
  return apiGet("/v1/approvals", z.array(PendingApprovalSchema));
}

export async function approveRun(
  approvalId: string,
  comment?: string,
): Promise<void> {
  await apiRequest(
    "POST",
    `/v1/approvals/${encodeURIComponent(approvalId)}/approve`,
    ApprovalDecisionResultSchema,
    comment ? { comment } : undefined,
  );
}

export async function rejectRun(
  approvalId: string,
  comment?: string,
): Promise<void> {
  await apiRequest(
    "POST",
    `/v1/approvals/${encodeURIComponent(approvalId)}/reject`,
    ApprovalDecisionResultSchema,
    comment ? { comment } : undefined,
  );
}

async function apiGet<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  return apiRequest("GET", path, schema);
}

async function apiRequest<T>(
  method: "GET" | "POST",
  path: string,
  schema: z.ZodType<T>,
  body?: unknown,
): Promise<T> {
  const identity = await getConsoleIdentity();
  let response: Response;
  try {
    response = await fetch(
      new URL(path, requireServerEnvironment("API_BASE_URL")),
      {
        method,
        cache: "no-store",
        headers: {
          authorization: `Bearer ${identity.accessToken}`,
          accept: "application/json",
          "x-request-id": crypto.randomUUID(),
          ...(body !== undefined ? { "content-type": "application/json" } : {}),
          ...(identity.testMode
            ? { "x-f4w-test-role": identity.roles[0] ?? "read-only" }
            : {}),
        },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: AbortSignal.timeout(8_000),
      },
    );
  } catch {
    throw new ConsoleApiError(
      "The operations API is currently unreachable.",
      503,
      "API_UNAVAILABLE",
    );
  }

  const responseBody: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const parsed = ApiErrorSchema.safeParse(responseBody);
    throw new ConsoleApiError(
      parsed.success ? parsed.data.message : "The API request failed.",
      response.status,
      parsed.success ? parsed.data.code : "API_ERROR",
      parsed.success ? parsed.data.requestId : undefined,
    );
  }

  const parsed = schema.safeParse(responseBody);
  if (!parsed.success) {
    throw new ConsoleApiError(
      "The API returned an incompatible response.",
      502,
      "INVALID_API_RESPONSE",
    );
  }
  return parsed.data;
}
