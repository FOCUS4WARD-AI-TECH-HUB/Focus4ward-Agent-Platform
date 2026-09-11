import { OpenAICompatibleProvider } from "./openai-compatible-provider";

/**
 * Google's Gemini API offers an OpenAI-compatible endpoint (same
 * /chat/completions and /models shape) at a v1beta path — see
 * https://ai.google.dev/gemini-api/docs/openai. Google revises model
 * version strings on its own cadence more aggressively than Anthropic/xAI;
 * `defaultModel` is a rolling "-latest" alias for that reason and should be
 * overridden via config once a specific dated version is pinned for
 * production. Added as a lower-cost, large-context alternative to
 * Anthropic for risk tiers that don't carry real client/legal/financial
 * exposure — see docs/adrs/0008-multi-provider-model-routing.md.
 */
export class GeminiProvider extends OpenAICompatibleProvider {
  constructor(
    apiKey: string,
    defaultModel = "gemini-flash-latest",
    fetchImpl: typeof fetch = fetch,
  ) {
    super(apiKey, defaultModel, "https://generativelanguage.googleapis.com/v1beta/openai", fetchImpl);
  }

  getProviderName(): string {
    return "gemini";
  }

  getProvider(): string {
    return "gemini";
  }

  /**
   * Soft format check only, like every sibling provider's validateApiKey —
   * not a security control. Google API keys don't follow as distinctive a
   * format as OpenAI/Anthropic/xAI's prefixes; "AIza..." is the common
   * convention for keys minted through Google AI Studio but isn't a
   * documented guarantee.
   */
  validateApiKey(apiKey: string): boolean {
    return apiKey.length >= 30;
  }
}
