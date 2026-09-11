import assert from "node:assert/strict";
import { test } from "node:test";
import { DeepSeekProvider } from "./deepseek-provider";

function fakeFetch(handler: (url: string, init?: RequestInit) => Response): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit) => handler(String(input), init)) as typeof fetch;
}

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return { ok, status, statusText: ok ? "OK" : "Error", json: async () => body, text: async () => "" } as Response;
}

test("targets DeepSeek's own API host, not OpenAI's, Grok's, or Gemini's", async () => {
  let calledUrl = "";
  const provider = new DeepSeekProvider(
    "sk-deepseek-test-key",
    "deepseek-chat",
    fakeFetch((url) => {
      calledUrl = url;
      return jsonResponse({
        model: "deepseek-chat",
        choices: [{ message: { content: "hi" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false });
  assert.match(calledUrl, /^https:\/\/api\.deepseek\.com\/v1\/chat\/completions$/);
});

test("reports its own provider name", () => {
  const provider = new DeepSeekProvider("sk-deepseek-test-key");
  assert.equal(provider.getProviderName(), "deepseek");
  assert.equal(provider.getProvider(), "deepseek");
});

test("validateApiKey accepts only sk-prefixed keys of a plausible length", () => {
  const provider = new DeepSeekProvider("sk-deepseek-test-key");
  assert.equal(provider.validateApiKey("sk-6c110ee831e943d3ba888a739699dedf"), true);
  assert.equal(provider.validateApiKey("not-a-key"), false);
  assert.equal(provider.validateApiKey("sk-short"), false);
});
