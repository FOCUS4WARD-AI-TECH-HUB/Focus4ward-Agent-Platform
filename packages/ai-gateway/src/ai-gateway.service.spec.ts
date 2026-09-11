import assert from "node:assert/strict";
import { test } from "node:test";
import { AIGatewayService, type AIUsageRecord } from "./ai-gateway.service";
import type { ModelProvider } from "./model-provider.interface";
import { ModelUnavailableError, ProviderHttpError } from "./provider-error";

type Completion = {
  content: string;
  model: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  finishReason: string;
};

function provider(
  name: string,
  handler: () => Promise<Completion>,
): ModelProvider {
  return {
    getProviderName: () => name,
    getProvider: () => name,
    isAvailable: async () => true,
    chatCompletion: async () => handler(),
    streamChatCompletion: async (request, onChunk) => {
      const response = await handler();
      onChunk(response.content);
      return response;
    },
    getAvailableModels: async () => [],
    validateApiKey: () => true,
  };
}
const success = (name: string) => async (): Promise<Completion> => ({
  content: name,
  model: `${name}-model`,
  usage: { promptTokens: 2, completionTokens: 3, totalTokens: 5 },
  finishReason: "stop",
});
const transient =
  (name: string, status = 429) =>
  async (): Promise<Completion> => {
    throw new ProviderHttpError("unavailable", name, status);
  };
const request = {
  messages: [{ role: "user" as const, content: "hi" }],
  stream: false,
};

test("accepts grok, gemini, and deepseek as configured providers, not just openai/anthropic", () => {
  assert.doesNotThrow(() => {
    const gateway = new AIGatewayService({
      defaultProvider: "grok",
      providers: {
        grok: { apiKey: "xai-test", defaultModel: "grok-4" },
        gemini: {
          apiKey: "AIzaTestKeyLongEnoughToPass",
          defaultModel: "gemini-flash-latest",
        },
        deepseek: { apiKey: "sk-deepseek-test", defaultModel: "deepseek-chat" },
      },
    });
    gateway.setDefaultProvider("gemini");
    gateway.setDefaultProvider("deepseek");
  });
});

test("uses DeepSeek when, and only when, it is explicitly selected", async () => {
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("deepseek", provider("deepseek", success("deepseek")));

  assert.equal(
    (await gateway.chatCompletion(request, "deepseek")).content,
    "deepseek",
  );
});

test("Gemini succeeds without fallback and records provider, model, tokens, and cost inputs", async () => {
  const usage: AIUsageRecord[] = [];
  const gateway = new AIGatewayService(
    { defaultProvider: "gemini" },
    {
      onUsage: (record) => {
        usage.push(record);
      },
    },
  );
  gateway.addProvider("gemini", provider("gemini", success("gemini")));
  const response = await gateway.chatCompletion(request, undefined, {
    runId: "run-1",
  });
  assert.equal(response.content, "gemini");
  assert.deepEqual(
    { ...usage[0], latencyMs: 0 },
    {
      runId: "run-1",
      provider: "gemini",
      model: "gemini-model",
      promptTokens: 2,
      completionTokens: 3,
      totalTokens: 5,
      latencyMs: 0,
      fallback: false,
    },
  );
});

test("falls from Gemini 429 or 503 to configured OpenRouter", async () => {
  for (const status of [429, 503]) {
    const usage: AIUsageRecord[] = [];
    const gateway = new AIGatewayService(
      { defaultProvider: "gemini" },
      {
        onUsage: (record) => {
          usage.push(record);
        },
      },
    );
    gateway.addProvider(
      "gemini",
      provider("gemini", transient("gemini", status)),
    );
    gateway.addProvider(
      "openrouter",
      provider("openrouter", success("openrouter")),
    );
    assert.equal(
      (
        await gateway.chatCompletion(request, undefined, {
          runId: "run-router",
        })
      ).content,
      "openrouter",
    );
    assert.equal(usage[0]?.provider, "openrouter");
    assert.equal(usage[0]?.model, "openrouter-model");
    assert.equal(usage[0]?.totalTokens, 5);
    assert.equal(usage[0]?.fallback, true);
  }
});

test("falls from Gemini through OpenRouter to Mistral and records fallback usage", async () => {
  const usage: AIUsageRecord[] = [];
  const gateway = new AIGatewayService(
    { defaultProvider: "gemini" },
    {
      onUsage: (record) => {
        usage.push(record);
      },
    },
  );
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", transient("openrouter", 503)),
  );
  gateway.addProvider("mistral", provider("mistral", success("mistral")));
  assert.equal(
    (await gateway.chatCompletion(request, undefined, { runId: "run-2" }))
      .content,
    "mistral",
  );
  assert.equal(usage[0]?.provider, "mistral");
  assert.equal(usage[0]?.model, "mistral-model");
  assert.equal(usage[0]?.totalTokens, 5);
  assert.equal(usage[0]?.fallback, true);
});

test("returns MODEL_UNAVAILABLE after Gemini, OpenRouter, and Mistral are unavailable", async () => {
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", transient("openrouter", 503)),
  );
  gateway.addProvider(
    "mistral",
    provider("mistral", transient("mistral", 504)),
  );
  await assert.rejects(gateway.chatCompletion(request), (error: unknown) => {
    assert.ok(error instanceof ModelUnavailableError);
    assert.equal(error.code, "MODEL_UNAVAILABLE");
    assert.deepEqual(
      error.attempts.map((attempt) => attempt.provider),
      ["gemini", "openrouter", "mistral"],
    );
    return true;
  });
});

test("skips an unconfigured OpenRouter and uses Mistral", async () => {
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider("mistral", provider("mistral", success("mistral")));
  assert.equal((await gateway.chatCompletion(request)).content, "mistral");
});

test("returns MODEL_UNAVAILABLE when Mistral is unconfigured after configured providers fail", async () => {
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", transient("openrouter", 503)),
  );
  await assert.rejects(gateway.chatCompletion(request), ModelUnavailableError);
});

test("never auto-selects DeepSeek, even when every permitted fallback fails", async () => {
  let deepSeekCalled = false;
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", transient("openrouter", 503)),
  );
  gateway.addProvider(
    "mistral",
    provider("mistral", transient("mistral", 504)),
  );
  gateway.addProvider(
    "deepseek",
    provider("deepseek", async () => {
      deepSeekCalled = true;
      return success("deepseek")();
    }),
  );
  await assert.rejects(gateway.chatCompletion(request), ModelUnavailableError);
  assert.equal(deepSeekCalled, false);
});

test("ignores caller-supplied fallback order and retains the reviewed chain", async () => {
  let deepSeekCalled = false;
  const gateway = new AIGatewayService({
    defaultProvider: "gemini",
    // The public configuration type has no fallback setting. This cast models
    // an untrusted JavaScript caller attempting to inject one at runtime.
    fallbackProviders: ["deepseek", "mistral", "openrouter"],
  } as unknown as import("./ai-gateway.service").AIGatewayConfig);
  gateway.addProvider("gemini", provider("gemini", transient("gemini")));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", transient("openrouter", 503)),
  );
  gateway.addProvider("mistral", provider("mistral", success("mistral")));
  gateway.addProvider(
    "deepseek",
    provider("deepseek", async () => {
      deepSeekCalled = true;
      return success("deepseek")();
    }),
  );

  assert.equal((await gateway.chatCompletion(request)).content, "mistral");
  assert.equal(deepSeekCalled, false);
});

test("explicit OpenRouter or Mistral selection never falls through to DeepSeek", async () => {
  for (const selectedProvider of ["openrouter", "mistral"]) {
    let deepSeekCalled = false;
    const gateway = new AIGatewayService({ defaultProvider: "gemini" });
    gateway.addProvider(
      selectedProvider,
      provider(selectedProvider, transient(selectedProvider, 503)),
    );
    gateway.addProvider(
      "deepseek",
      provider("deepseek", async () => {
        deepSeekCalled = true;
        return success("deepseek")();
      }),
    );

    await assert.rejects(
      gateway.chatCompletion(request, selectedProvider),
      ModelUnavailableError,
    );
    assert.equal(deepSeekCalled, false);
  }
});

test("does not fall back on a non-transient request error", async () => {
  let routerCalled = false;
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini", 400)));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", async () => {
      routerCalled = true;
      return success("openrouter")();
    }),
  );
  await assert.rejects(gateway.chatCompletion(request), ProviderHttpError);
  assert.equal(routerCalled, false);
});

test("applies the same permitted fallback chain to streaming requests", async () => {
  const chunks: string[] = [];
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", provider("gemini", transient("gemini", 503)));
  gateway.addProvider(
    "openrouter",
    provider("openrouter", success("openrouter")),
  );
  assert.equal(
    (await gateway.streamChatCompletion(request, (chunk) => chunks.push(chunk)))
      .content,
    "openrouter",
  );
  assert.deepEqual(chunks, ["openrouter"]);
});

test("does not fall back after a streaming provider has emitted output", async () => {
  let routerCalled = false;
  const chunks: string[] = [];
  const gateway = new AIGatewayService({ defaultProvider: "gemini" });
  gateway.addProvider("gemini", {
    ...provider("gemini", success("gemini")),
    streamChatCompletion: async (_request, onChunk) => {
      onChunk("partial");
      throw new ProviderHttpError("connection lost", "gemini", 503);
    },
  });
  gateway.addProvider(
    "openrouter",
    provider("openrouter", async () => {
      routerCalled = true;
      return success("openrouter")();
    }),
  );

  await assert.rejects(
    gateway.streamChatCompletion(request, (chunk) => chunks.push(chunk)),
    ProviderHttpError,
  );
  assert.deepEqual(chunks, ["partial"]);
  assert.equal(routerCalled, false);
});
