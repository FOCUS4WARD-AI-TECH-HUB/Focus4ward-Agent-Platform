import {
  ModelConfig,
  ChatCompletionRequest,
  ChatCompletionResponse,
} from "./model-config";
import { ModelProvider } from "./model-provider.interface";
import { OpenAIProvider } from "./openai-provider";
import { AnthropicProvider } from "./anthropic-provider";
import { GrokProvider } from "./grok-provider";
import { GeminiProvider } from "./gemini-provider";
import { DeepSeekProvider } from "./deepseek-provider";
import { OpenRouterProvider } from "./openrouter-provider";
import { MistralProvider } from "./mistral-provider";
import { ModelUnavailableError, classifyProviderError } from "./provider-error";
import { z } from "zod";

const AIGatewayConfigSchema = z.object({
  defaultProvider: z
    .enum([
      "openai",
      "anthropic",
      "grok",
      "gemini",
      "openrouter",
      "mistral",
      "deepseek",
    ])
    .default("openai"),
  providers: z
    .record(
      z.string(),
      z.object({
        apiKey: z.string().min(1),
        defaultModel: z.string().min(1),
      }),
    )
    .optional(),
  rateLimits: z
    .object({
      requestsPerMinute: z.number().int().positive().default(60),
      tokensPerMinute: z.number().int().positive().default(90000),
    })
    .optional(),
});

/**
 * This order is intentionally not configuration. ADR-0010 requires that
 * DeepSeek remain an explicit opt-in provider because model prompts can carry
 * client, financial, and contract data. The automatic Gemini resilience path
 * therefore has this fixed, reviewed data-governance boundary.
 */
const GEMINI_FALLBACK_CHAIN = ["openrouter", "mistral"] as const;

/** Callers may omit fields supplied by the configuration schema defaults. */
export type AIGatewayConfig = z.input<typeof AIGatewayConfigSchema>;

export interface AIUsageRecord {
  runId: string;
  provider: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
  fallback: boolean;
}

export class AIGatewayService {
  private providers: Map<string, ModelProvider> = new Map();
  private defaultProvider: string;
  private rateLimiter: Map<string, number[]> = new Map();
  private readonly onUsage?: (record: AIUsageRecord) => Promise<void> | void;
  private readonly onProviderAttempt?: (record: {
    provider: string;
    model?: string;
    status?: number;
    classification?: "TRANSIENT" | "NON_TRANSIENT";
    fallback: boolean;
    success: boolean;
    latencyMs: number;
  }) => Promise<void> | void;

  constructor(
    config: AIGatewayConfig,
    options?: {
      onUsage?: (record: AIUsageRecord) => Promise<void> | void;
      onProviderAttempt?: AIGatewayService["onProviderAttempt"];
    },
  ) {
    const validated = AIGatewayConfigSchema.parse(config);
    this.defaultProvider = validated.defaultProvider;
    this.onUsage = options?.onUsage;
    this.onProviderAttempt = options?.onProviderAttempt;

    // Initialize providers
    if (validated.providers) {
      for (const [providerName, providerConfig] of Object.entries(
        validated.providers,
      )) {
        const config = providerConfig as {
          apiKey: string;
          defaultModel: string;
        };
        switch (providerName) {
          case "openai":
            this.providers.set(
              providerName,
              new OpenAIProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "anthropic":
            this.providers.set(
              providerName,
              new AnthropicProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "grok":
            this.providers.set(
              providerName,
              new GrokProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "gemini":
            this.providers.set(
              providerName,
              new GeminiProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "deepseek":
            this.providers.set(
              providerName,
              new DeepSeekProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "openrouter":
            this.providers.set(
              providerName,
              new OpenRouterProvider(config.apiKey, config.defaultModel),
            );
            break;
          case "mistral":
            this.providers.set(
              providerName,
              new MistralProvider(config.apiKey, config.defaultModel),
            );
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
    provider?: string,
    usageContext?: { runId: string },
  ): Promise<ChatCompletionResponse> {
    const chain = this.chainFor(provider);
    const attempts: ConstructorParameters<typeof ModelUnavailableError>[0] = [];
    for (const [index, targetProvider] of chain.entries()) {
      const modelProvider = this.providers.get(targetProvider);
      if (!modelProvider) continue;
      const startedAt = Date.now();
      try {
        this.checkRateLimit(targetProvider);
        const response = await modelProvider.chatCompletion(request);
        const latencyMs = Date.now() - startedAt;
        await this.onProviderAttempt?.({
          provider: targetProvider,
          model: response.model,
          fallback: index > 0,
          success: true,
          latencyMs,
        });
        if (usageContext && this.onUsage)
          await this.onUsage({
            runId: usageContext.runId,
            provider: targetProvider,
            model: response.model,
            promptTokens: response.usage.promptTokens,
            completionTokens: response.usage.completionTokens,
            totalTokens: response.usage.totalTokens,
            latencyMs,
            fallback: index > 0,
          });
        return response;
      } catch (error) {
        const failure = classifyProviderError(error);
        await this.onProviderAttempt?.({
          provider: targetProvider,
          fallback: index > 0,
          success: false,
          latencyMs: Date.now() - startedAt,
          ...failure,
        });
        if (failure.classification === "NON_TRANSIENT") throw error;
        attempts.push({
          provider: targetProvider,
          error: error instanceof Error ? error.message : String(error),
          ...failure,
        });
      }
    }
    throw new ModelUnavailableError(attempts);
  }

  /**
   * Execute a streaming chat completion request
   */
  async streamChatCompletion(
    request: ChatCompletionRequest,
    onChunk: (chunk: string) => void,
    provider?: string,
  ): Promise<ChatCompletionResponse> {
    const chain = this.chainFor(provider);
    const attempts: ConstructorParameters<typeof ModelUnavailableError>[0] = [];

    for (const targetProvider of chain) {
      const modelProvider = this.providers.get(targetProvider);
      if (!modelProvider) continue;
      let emittedChunk = false;

      try {
        this.checkRateLimit(targetProvider);
        return await modelProvider.streamChatCompletion(request, (chunk) => {
          emittedChunk = true;
          onChunk(chunk);
        });
      } catch (error) {
        // Retrying after output has reached the caller could duplicate or
        // contradict generated text, so only failures before the first chunk
        // can safely enter the automatic resilience chain.
        if (emittedChunk) throw error;
        const failure = classifyProviderError(error);
        if (failure.classification === "NON_TRANSIENT") throw error;
        attempts.push({
          provider: targetProvider,
          error: error instanceof Error ? error.message : String(error),
          ...failure,
        });
      }
    }

    throw new ModelUnavailableError(attempts);
  }

  /** Only the default Gemini route can automatically fall through. Explicit
   * provider selection—including DeepSeek—always remains a single-provider call. */
  private chainFor(explicitProvider?: string): string[] {
    if (explicitProvider) return [explicitProvider];
    return this.defaultProvider === "gemini"
      ? ["gemini", ...GEMINI_FALLBACK_CHAIN]
      : [this.defaultProvider];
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
    timestamps = timestamps.filter((timestamp) => timestamp > oneMinuteAgo);

    if (timestamps.length >= 60) {
      // 60 requests per minute
      throw new Error(`Rate limit exceeded for provider ${provider}`);
    }

    timestamps.push(now);
    this.rateLimiter.set(provider, timestamps);
  }

  /**
   * Get provider statistics
   */
  getProviderStats(): Record<
    string,
    { available: boolean; requestCount: number }
  > {
    const stats: Record<string, { available: boolean; requestCount: number }> =
      {};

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
