import { OpenAICompatibleProvider } from "./openai-compatible-provider";

/**
 * Mistral's API is OpenAI SDK-compatible — same /chat/completions and
 * /models shape as OpenAIProvider, different host and default model. Added
 * as an automatic-fallback provider in the AI gateway's resilience chain
 * (see provider-router logic in ai-gateway.service.ts), after OpenRouter.
 * The chain ends here; DeepSeek remains explicit-only under ADR-0010.
 */
export class MistralProvider extends OpenAICompatibleProvider {
  constructor(
    apiKey: string,
    defaultModel = "mistral-small-latest",
    fetchImpl: typeof fetch = fetch,
  ) {
    super(apiKey, defaultModel, "https://api.mistral.ai/v1", fetchImpl);
  }

  getProviderName(): string {
    return "mistral";
  }

  getProvider(): string {
    return "mistral";
  }

  /**
   * Soft format check only, like every sibling provider's validateApiKey —
   * not a security control. Mistral keys don't follow a documented prefix
   * convention the way OpenAI/Anthropic/xAI/OpenRouter keys do, so this is
   * a length check only.
   */
  validateApiKey(apiKey: string): boolean {
    return apiKey.length >= 32;
  }
}
