import "server-only";
import {
  ApiErrorSchema,
  OperationsOverviewResponseSchema,
  RunDetailResponseSchema,
  RunListResponseSchema,
  type OperationsOverviewResponse,
  type RunDetailResponse,
  type RunListResponse,
} from "@f4w/contracts";
import type { z } from "zod";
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

async function apiGet<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const identity = await getConsoleIdentity();
  let response: Response;
  try {
    response = await fetch(
      new URL(path, requireServerEnvironment("API_BASE_URL")),
      {
        cache: "no-store",
        headers: {
          authorization: `Bearer ${identity.accessToken}`,
          accept: "application/json",
          "x-request-id": crypto.randomUUID(),
          ...(identity.testMode
            ? { "x-f4w-test-role": identity.roles[0] ?? "read-only" }
            : {}),
        },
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

  const body: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const parsed = ApiErrorSchema.safeParse(body);
    throw new ConsoleApiError(
      parsed.success ? parsed.data.message : "The API request failed.",
      response.status,
      parsed.success ? parsed.data.code : "API_ERROR",
      parsed.success ? parsed.data.requestId : undefined,
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    throw new ConsoleApiError(
      "The API returned an incompatible response.",
      502,
      "INVALID_API_RESPONSE",
    );
  }
  return parsed.data;
}
