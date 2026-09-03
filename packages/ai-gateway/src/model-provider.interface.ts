import { ChatCompletionRequest, ChatCompletionResponse } from "./model-config";

export interface ModelProvider {
  /**
   * Get the provider name
   */
  getProviderName(): string;

  /**
   * Get the provider name
   */
  getProvider(): string;

  /**
   * Check if the provider is available
   */
  isAvailable(): Promise<boolean>;

  /**
   * Execute a chat completion request
   */
  chatCompletion(request: ChatCompletionRequest): Promise<ChatCompletionResponse>;

  /**
   * Execute a streaming chat completion request
   */
  streamChatCompletion(
    request: ChatCompletionRequest,
    onChunk: (chunk: string) => void
  ): Promise<ChatCompletionResponse>;

  /**
   * Get available models for this provider
   */
  getAvailableModels(): Promise<string[]>;

  /**
   * Validate API key format
   */
  validateApiKey(apiKey: string): boolean;
}
