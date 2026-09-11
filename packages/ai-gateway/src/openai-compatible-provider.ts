import { ModelProvider } from "./model-provider.interface";
import { ChatCompletionRequest, ChatCompletionResponse } from "./model-config";
import { ProviderHttpError } from "./provider-error";

interface OpenAICompatibleChatResponse {
  model: string;
  choices: { message: { content: string }; finish_reason: string }[];
  usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
}

/**
 * Shared request/response mapping for any provider whose API is
 * OpenAI-compatible (same /chat/completions and /models shape, differing
 * only in base URL, auth header, default model, and key format) — Grok and
 * Gemini both qualify; see docs/adrs/0008-multi-provider-model-routing.md.
 * `fetchImpl` is injectable so subclasses are testable without a real
 * network call, the same pattern used for SmtpMailConnector/HostingerMailClient.
 */
export abstract class OpenAICompatibleProvider implements ModelProvider {
  protected constructor(
    protected readonly apiKey: string,
    protected readonly defaultModel: string,
    protected readonly baseUrl: string,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  abstract getProviderName(): string;
  abstract getProvider(): string;
  abstract validateApiKey(apiKey: string): boolean;

  protected authHeaders(): Record<string, string> {
    return { Authorization: `Bearer ${this.apiKey}` };
  }

  async isAvailable(): Promise<boolean> {
    try {
      const response = await this.fetchImpl(`${this.baseUrl}/models`, {
        headers: this.authHeaders(),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async chatCompletion(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    const response = await this.fetchImpl(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { ...this.authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        model: request.model ?? this.defaultModel,
        messages: request.messages,
        max_tokens: request.maxTokens ?? 4096,
        temperature: request.temperature ?? 0.7,
        top_p: request.topP,
      }),
    });

    if (!response.ok) {
      throw new ProviderHttpError(
        await this.errorMessage(response),
        this.getProvider(),
        response.status,
      );
    }

    const data = (await response.json()) as OpenAICompatibleChatResponse;
    const choice = data.choices[0];
    if (!choice) {
      throw new Error(`${this.getProviderName()} API returned no completion choices`);
    }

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
    onChunk: (chunk: string) => void,
  ): Promise<ChatCompletionResponse> {
    const response = await this.fetchImpl(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { ...this.authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        model: request.model ?? this.defaultModel,
        messages: request.messages,
        max_tokens: request.maxTokens ?? 4096,
        temperature: request.temperature ?? 0.7,
        top_p: request.topP,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new ProviderHttpError(
        await this.errorMessage(response),
        this.getProvider(),
        response.status,
      );
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullContent = "";

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const lines = decoder
          .decode(value)
          .split("\n")
          .filter((line) => line.trim() !== "");

        for (const line of lines) {
          if (line === "data: [DONE]") continue;
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.slice(6));
            const content = data.choices?.[0]?.delta?.content;
            if (content) {
              fullContent += content;
              onChunk(content);
            }
          } catch {
            // Partial SSE frame split across chunk boundaries; the rest of
            // this frame arrives in a later read().
          }
        }
      }
    }

    return {
      content: fullContent,
      model: request.model ?? this.defaultModel,
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      finishReason: "stop",
    };
  }

  async getAvailableModels(): Promise<string[]> {
    try {
      const response = await this.fetchImpl(`${this.baseUrl}/models`, {
        headers: this.authHeaders(),
      });
      if (!response.ok) return [];
      const data = (await response.json()) as { data?: unknown };
      return Array.isArray(data.data)
        ? data.data
            .map((model: { id?: unknown }) => model.id)
            .filter((id: unknown): id is string => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  }

  private async errorMessage(response: Response): Promise<string> {
    const detail = await response.text().catch(() => "");
    return `${this.getProviderName()} API error ${response.status} ${response.statusText}${detail ? `: ${detail}` : ""}`;
  }
}
