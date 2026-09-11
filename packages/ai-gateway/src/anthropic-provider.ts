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

  constructor(apiKey: string, defaultModel: string = "claude-sonnet-5") {
    this.apiKey = apiKey;
    this.defaultModel = defaultModel;
  }

  getProviderName(): string {
    return "anthropic";
  }

  getProvider(): string {
    return "anthropic";
  }

  /**
   * Availability probe. Uses the token-counting endpoint rather than a real
   * completion: it exercises the same auth and model routing but is not
   * billed, so a health check never costs money.
   */
  async isAvailable(): Promise<boolean> {
    try {
      const response = await _fetch(`${this.baseUrl}/messages/count_tokens`, {
        method: "POST",
        headers: {
          "x-api-key": this.apiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.defaultModel,
          messages: [{ role: "user", content: "Hi" }],
        }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async chatCompletion(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    // Convert OpenAI format to Anthropic format
    const { messages, system } = this.convertMessages(request.messages);

    const response = await _fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages,
        ...(system ? { system } : {}),
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(
        `Anthropic API error ${response.status} ${response.statusText}${detail ? `: ${detail}` : ""}`,
      );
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
    const { messages, system } = this.convertMessages(request.messages);

    const response = await _fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages,
        ...(system ? { system } : {}),
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
        stream: true,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(
        `Anthropic API error ${response.status} ${response.statusText}${detail ? `: ${detail}` : ""}`,
      );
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
      "claude-opus-5",
      "claude-sonnet-5",
      "claude-fable-5",
      "claude-haiku-4-5-20251001",
    ];
  }

  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("sk-ant-") && apiKey.length >= 30;
  }

  /**
   * Splits OpenAI-style messages into the Messages API's shape: system
   * prompts belong in the top-level `system` parameter, not folded into a
   * user turn. Multiple system messages are joined, since the API accepts
   * only one.
   */
  convertMessages(messages: any[]): {
    messages: any[];
    system: string | undefined;
  } {
    const anthropicMessages: any[] = [];
    const systemParts: string[] = [];

    for (const message of messages) {
      if (message.role === "system") {
        systemParts.push(message.content);
      } else if (message.role === "user" || message.role === "assistant") {
        anthropicMessages.push({
          role: message.role,
          content: message.content,
        });
      }
    }

    return {
      messages: anthropicMessages,
      system: systemParts.length > 0 ? systemParts.join("\n\n") : undefined,
    };
  }
}
