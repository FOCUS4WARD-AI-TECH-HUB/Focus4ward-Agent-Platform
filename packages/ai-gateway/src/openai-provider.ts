import { ModelProvider } from "./model-provider.interface";
import { ChatCompletionRequest, ChatCompletionResponse } from "./model-config";

// Type-safe polyfills for Node.js environment
declare const fetch: any;
declare const TextDecoder: any;

const _fetch = (globalThis as any).fetch;
const _TextDecoder = (globalThis as any).TextDecoder;

export class OpenAIProvider implements ModelProvider {
  private apiKey: string;
  private defaultModel: string;
  private baseUrl: string = "https://api.openai.com/v1";

  constructor(apiKey: string, defaultModel: string = "gpt-4") {
    this.apiKey = apiKey;
    this.defaultModel = defaultModel;
  }

  getProviderName(): string {
    return "openai";
  }

  getProvider(): string {
    return "openai";
  }

  async isAvailable(): Promise<boolean> {
    try {
      const response = await _fetch(`${this.baseUrl}/models`, {
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async chatCompletion(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    const response = await _fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages: request.messages,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const choice = data.choices[0];

    return {
      content: choice.message.content,
      model: data.model,
      usage: {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      },
      finishReason: choice.finish_reason,
    };
  }

  async streamChatCompletion(
    request: ChatCompletionRequest,
    onChunk: (chunk: string) => void
  ): Promise<ChatCompletionResponse> {
    const response = await _fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model || this.defaultModel,
        messages: request.messages,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        top_p: request.topP,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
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
          if (lineStr === "data: [DONE]") continue;
          if (lineStr.startsWith("data: ")) {
            try {
              const data = JSON.parse(lineStr.slice(6));
              const content = data.choices[0]?.delta?.content;
              if (content) {
                fullContent += content;
                onChunk(content);
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    }

    // Return a basic response (in production, you'd track usage properly)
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
    const response = await _fetch(`${this.baseUrl}/models`, {
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
      },
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.data.map((model: any) => model.id);
  }

  validateApiKey(apiKey: string): boolean {
    return apiKey.startsWith("sk-") && apiKey.length >= 20;
  }
}
