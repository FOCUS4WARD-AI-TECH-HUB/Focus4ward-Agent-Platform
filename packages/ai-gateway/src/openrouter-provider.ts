import { OpenAICompatibleProvider } from "./openai-compatible-provider";

/**
 * OpenRouter's API is OpenAI SDK-compatible — same /chat/completions and
 * /models shape as OpenAIProvider, different host and default model. Added
 * as an automatic-fallback provider in the AI gateway's resilience chain
 * (see provider-router logic in ai-gateway.service.ts): when Gemini is
 * unavailable or rate-limited, the gateway falls through to this provider
 * before Mistral. DeepSeek is deliberately excluded by ADR-0010. "openrouter/auto" is OpenRouter's own
 * auto-routing meta-model, a sensible default for a provider whose whole
 * job here is "give me a working completion from whatever is up."
 */
export class OpenRouterProvider extends OpenAICompatibleProvider {
  constructor(
    apiKey: string,
    defaultModel = "openrouter/auto",
    fetchImpl: typeof fetch = fetch,
  ) {
    super(apiKey, defaultModel, "https://openrouter.ai/api/v1", fetchImpl);
  }

  getProviderName(): string {
    return "openrouter";
  }

  getProvider(): string {
    return "openrouter";
  }

  /** Soft format check only, like every sibling provider's validateApiKey — not a security control. */
  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("sk-or-") && apiKey.length >= 20;
  }
}
