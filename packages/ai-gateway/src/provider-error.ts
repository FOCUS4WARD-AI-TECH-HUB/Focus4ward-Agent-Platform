/**
 * Thrown by an OpenAICompatibleProvider (and any provider that wants to
 * participate correctly in AIGatewayService's fallback router) instead of a
 * plain Error, so the router can classify a failure as transient
 * (worth trying the next provider) or not (a real request/config problem
 * that must surface to the caller) without parsing message text.
 */
export class ProviderHttpError extends Error {
  constructor(
    message: string,
    readonly provider: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ProviderHttpError";
  }
}

export type FailureClassification = "TRANSIENT" | "NON_TRANSIENT";

/**
 * HTTP statuses that mean "this provider is temporarily unable to serve
 * the request" — rate limiting, quota exhaustion, and upstream/server-side
 * unavailability. Everything else (400 malformed request, 401/403 auth,
 * 404 unknown model, 422 invalid params, ...) is a request or configuration
 * problem that retrying against a *different* provider would not fix and
 * that the caller needs to see, not have silently masked by a fallback.
 */
const TRANSIENT_HTTP_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

export function classifyProviderError(error: unknown): {
  status?: number;
  classification: FailureClassification;
} {
  if (error instanceof ProviderHttpError) {
    return {
      status: error.status,
      classification: TRANSIENT_HTTP_STATUSES.has(error.status)
        ? "TRANSIENT"
        : "NON_TRANSIENT",
    };
  }
  // No HTTP status at all means the request never got a response from the
  // provider — a network failure, DNS error, or timeout. That is exactly
  // what the fallback chain exists for, so it is treated as transient.
  return { classification: "TRANSIENT" };
}

/**
 * Thrown when every configured provider in the fallback chain has been
 * tried and none produced a usable response — the AI gateway's equivalent
 * of "no upstream available." Callers should treat this as a hard failure,
 * not retry it themselves (the chain already represents every provider
 * available); the workflow run records it and fails the run, same as any
 * other model error.
 */
export class ModelUnavailableError extends Error {
  readonly code = "MODEL_UNAVAILABLE";

  constructor(
    readonly attempts: {
      provider: string;
      status?: number;
      classification: FailureClassification;
      error: string;
    }[],
  ) {
    super(
      attempts.length === 0
        ? "MODEL_UNAVAILABLE: no AI provider is configured"
        : `MODEL_UNAVAILABLE: every configured provider failed (${attempts
            .map((a) => `${a.provider}:${a.status ?? "network_error"}`)
            .join(", ")})`,
    );
    this.name = "ModelUnavailableError";
  }
}
