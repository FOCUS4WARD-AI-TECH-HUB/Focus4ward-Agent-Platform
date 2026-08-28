import { ModelProvider } from "./model-provider.interface";
import { ChatCompletionRequest, ChatCompletionResponse } from "./model-config";

// Type-safe polyfills for Node.js environment
declare const fetch: any;
declare const TextDecoder: any;

const _fetch = (globalThis as any).fetch;
const _TextDecoder = (globalThis as any).TextDecoder;

export class AnthropicProvider implements ModelProvider {
  private apiKey: string;
  private defaultModel: string;
  private baseUrl: string = "https://api.anthropic.com/v1";

  constructor(apiKey: string, defaultModel: string = "claude-3-5-sonnet-20241022") {
    this.apiKey = apiKey;
    this.defaultModel = defaultModel;
  }

  getProviderName(): string {
    return "anthropic";
  }

  getProvider(): string {
    return "anthropic";
  }

  async isAvailable(): Promise<boolean> {
    try {
      const response = await _fetch(`${this.baseUrl}/messages`, {
        method: "POST",
        headers: {
          "x-api-key": this.apiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.defaultModel,
          max_tokens: 10,
          messages: [{ role: "user", content: "Hi" }],
        }),
      });
      return response.ok || response.status === 400; // 400 might mean invalid request but API is available
    } catch {
      return false;
    }
  }

  async chatCompletion(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    // Convert OpenAI format to Anthropic format
    const anthropicMessages = this.convertMessages(request.messages);

    const response = await _fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages: anthropicMessages,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      content: data.content[0].text,
      model: data.model,
      usage: {
        promptTokens: data.usage.input_tokens,
        completionTokens: data.usage.output_tokens,
        totalTokens: data.usage.input_tokens + data.usage.output_tokens,
      },
      finishReason: data.stop_reason,
    };
  }

  async streamChatCompletion(
    request: ChatCompletionRequest,
    onChunk: (chunk: string) => void
  ): Promise<ChatCompletionResponse> {
    const anthropicMessages = this.convertMessages(request.messages);

    const response = await _fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages: anthropicMessages,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    const decoder = _TextDecoder ? new _TextDecoder() : { decode: (buf: any) => 'text-decode-fallback' };
    let fullContent = "";

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((line: string) => line.trim() !== "");

        for (const line of lines) {
          const lineStr: string = line;
          if (lineStr === "event: message_stop") continue;
          if (lineStr.startsWith("data: ")) {
            try {
              const data = JSON.parse(lineStr.slice(6));
              if (data.type === "content_block_delta" && data.delta?.text) {
                fullContent += data.delta.text;
                onChunk(data.delta.text);
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    }

    return {
      content: fullContent,
      model: request.model || this.defaultModel,
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
      finishReason: "stop",
    };
  }

  async getAvailableModels(): Promise<string[]> {
    // Anthropic doesn't have a models endpoint, return known models
    return [
      "claude-3-5-sonnet-20241022",
      "claude-3-5-haiku-20241022",
      "claude-3-opus-20240229",
      "claude-3-sonnet-20240229",
      "claude-3-haiku-20240307",
    ];
  }

  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("sk-ant-") && apiKey.length >= 30;
  }

  private convertMessages(messages: any[]): any[] {
    const anthropicMessages: any[] = [];
    let systemMessage = "";

    for (const message of messages) {
      if (message.role === "system") {
        systemMessage = message.content;
      } else if (message.role === "user") {
        anthropicMessages.push({
          role: "user",
          content: systemMessage ? `${systemMessage}\n\n${message.content}` : message.content,
        });
        systemMessage = ""; // Reset after using
      } else if (message.role === "assistant") {
        anthropicMessages.push({
          role: "assistant",
          content: message.content,
        });
      }
    }

    return anthropicMessages;
  }
}
