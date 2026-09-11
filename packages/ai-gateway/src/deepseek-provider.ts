import { OpenAICompatibleProvider } from "./openai-compatible-provider";

/**
 * DeepSeek's API is OpenAI SDK-compatible — same /chat/completions and
 * /models shape as OpenAIProvider, different host and default model.
 *
 * Deliberately NOT wired as a default provider anywhere in this platform
 * (see apps/worker/src/main.ts and docs/adrs/0010-deepseek-provider.md):
 * DeepSeek's hosted API stores prompts/completions on PRC servers with no
 * DPA/BAA and is subject to Chinese state-intelligence-cooperation law.
 * This platform's AI gateway carries real client PII, financial figures,
 * and contract drafts. Built because the product owner explicitly asked
 * for it after being told this, not because it's judged safe by default —
 * available as an explicit opt-in provider, never the fallback.
 */
export class DeepSeekProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string, defaultModel = "deepseek-chat", fetchImpl: typeof fetch = fetch) {
    super(apiKey, defaultModel, "https://api.deepseek.com/v1", fetchImpl);
  }

  getProviderName(): string {
    return "deepseek";
  }

  getProvider(): string {
    return "deepseek";
  }

  /** Soft format check only, like every sibling provider's validateApiKey — not a security control. */
  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("sk-") && apiKey.length >= 20;
  }
}
