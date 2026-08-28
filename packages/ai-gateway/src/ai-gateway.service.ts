import { ModelConfig, ChatCompletionRequest, ChatCompletionResponse } from "./model-config";
import { ModelProvider } from "./model-provider.interface";
import { OpenAIProvider } from "./openai-provider";
import { AnthropicProvider } from "./anthropic-provider";
import { z } from "zod";

const AIGatewayConfigSchema = z.object({
  defaultProvider: z.enum(["openai", "anthropic"]).default("openai"),
  providers: z.record(z.string(), z.object({
    apiKey: z.string().min(1),
    defaultModel: z.string().min(1),
  })).optional(),
  rateLimits: z.object({
    requestsPerMinute: z.number().int().positive().default(60),
    tokensPerMinute: z.number().int().positive().default(90000),
  }).optional(),
});

export type AIGatewayConfig = z.infer<typeof AIGatewayConfigSchema>;

export class AIGatewayService {
  private providers: Map<string, ModelProvider> = new Map();
  private defaultProvider: string;
  private rateLimiter: Map<string, number[]> = new Map();

  constructor(config: AIGatewayConfig) {
    const validated = AIGatewayConfigSchema.parse(config);
    this.defaultProvider = validated.defaultProvider;

    // Initialize providers
    if (validated.providers) {
      for (const [providerName, providerConfig] of Object.entries(validated.providers)) {
        const config = providerConfig as { apiKey: string; defaultModel: string };
        switch (providerName) {
          case "openai":
            this.providers.set(providerName, new OpenAIProvider(config.apiKey, config.defaultModel));
            break;
          case "anthropic":
            this.providers.set(providerName, new AnthropicProvider(config.apiKey, config.defaultModel));
            break;
        }
      }
    }
  }

  /**
   * Execute a chat completion request
   */
  async chatCompletion(
    request: ChatCompletionRequest,
    provider?: string
  ): Promise<ChatCompletionResponse> {
    const targetProvider = provider || this.defaultProvider;
    const modelProvider = this.providers.get(targetProvider);

    if (!modelProvider) {
      throw new Error(`Provider ${targetProvider} not configured`);
    }

    // Check rate limits
    this.checkRateLimit(targetProvider);

    return await modelProvider.chatCompletion(request);
  }

  /**
   * Execute a streaming chat completion request
   */
  async streamChatCompletion(
    request: ChatCompletionRequest,
    onChunk: (chunk: string) => void,
    provider?: string
  ): Promise<ChatCompletionResponse> {
    const targetProvider = provider || this.defaultProvider;
    const modelProvider = this.providers.get(targetProvider);

    if (!modelProvider) {
      throw new Error(`Provider ${targetProvider} not configured`);
    }

    // Check rate limits
    this.checkRateLimit(targetProvider);

    return await modelProvider.streamChatCompletion(request, onChunk);
  }

  /**
   * Get available models from all configured providers
   */
  async getAvailableModels(): Promise<Record<string, string[]>> {
    const models: Record<string, string[]> = {};

    for (const [providerName, provider] of this.providers.entries()) {
      try {
        models[providerName] = await provider.getAvailableModels();
      } catch (error) {
        models[providerName] = [];
      }
    }

    return models;
  }

  /**
   * Add a new provider configuration
   */
  addProvider(providerName: string, provider: ModelProvider): void {
    this.providers.set(providerName, provider);
  }

  /**
   * Remove a provider configuration
   */
  removeProvider(providerName: string): void {
    this.providers.delete(providerName);
  }

  /**
   * Set the default provider
   */
  setDefaultProvider(providerName: string): void {
    if (!this.providers.has(providerName)) {
      throw new Error(`Provider ${providerName} not configured`);
    }
    this.defaultProvider = providerName;
  }

  /**
   * Simple rate limiting implementation
   */
  private checkRateLimit(provider: string): void {
    const now = Date.now();
    const oneMinuteAgo = now - 60000;
    
    let timestamps = this.rateLimiter.get(provider) || [];
    timestamps = timestamps.filter(timestamp => timestamp > oneMinuteAgo);
    
    if (timestamps.length >= 60) { // 60 requests per minute
      throw new Error(`Rate limit exceeded for provider ${provider}`);
    }
    
    timestamps.push(now);
    this.rateLimiter.set(provider, timestamps);
  }

  /**
   * Get provider statistics
   */
  getProviderStats(): Record<string, { available: boolean; requestCount: number }> {
    const stats: Record<string, { available: boolean; requestCount: number }> = {};

    for (const [providerName] of this.providers.entries()) {
      const timestamps = this.rateLimiter.get(providerName) || [];
      stats[providerName] = {
        available: true, // Would need to check actual availability
        requestCount: timestamps.length,
      };
    }

    return stats;
  }
}
