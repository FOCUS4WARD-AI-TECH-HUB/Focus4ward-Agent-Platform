import { OpenAICompatibleProvider } from "./openai-compatible-provider";

/**
 * xAI's Grok API is OpenAI SDK-compatible — same /chat/completions and
 * /models shape as OpenAIProvider, different host and default model. Added
 * as a lower-cost alternative to Anthropic for risk tiers that don't carry
 * real client/legal/financial exposure — see
 * docs/adrs/0008-multi-provider-model-routing.md.
 */
export class GrokProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string, defaultModel = "grok-4", fetchImpl: typeof fetch = fetch) {
    super(apiKey, defaultModel, "https://api.x.ai/v1", fetchImpl);
  }

  getProviderName(): string {
    return "grok";
  }

  getProvider(): string {
    return "grok";
  }

  /** Soft format check only, like every sibling provider's validateApiKey — not a security control. */
  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("xai-") && apiKey.length >= 20;
  }
}
