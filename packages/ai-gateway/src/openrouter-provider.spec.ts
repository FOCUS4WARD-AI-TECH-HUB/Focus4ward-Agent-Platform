import assert from "node:assert/strict";
import { test } from "node:test";
import { OpenRouterProvider } from "./openrouter-provider";
import { ProviderHttpError } from "./provider-error";

function fakeFetch(handler: (url: string, init?: RequestInit) => Response): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit) => handler(String(input), init)) as typeof fetch;
}

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    statusText: ok ? "OK" : "Error",
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as Response;
}

test("targets OpenRouter's API host, not OpenAI's", async () => {
  let calledUrl = "";
  const provider = new OpenRouterProvider(
    "sk-or-test",
    "openrouter/auto",
    fakeFetch((url) => {
      calledUrl = url;
      return jsonResponse({
        model: "openrouter/auto",
        choices: [{ message: { content: "hi" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false });
  assert.match(calledUrl, /^https:\/\/openrouter\.ai\/api\/v1\/chat\/completions$/);
});

test("sends the API key as a Bearer token and maps the response", async () => {
  let sentAuth: string | undefined;
  const provider = new OpenRouterProvider(
    "sk-or-test-key",
    "openrouter/auto",
    fakeFetch((_url, init) => {
      sentAuth = (init?.headers as Record<string, string>).Authorization;
      return jsonResponse({
        model: "openrouter/auto",
        choices: [{ message: { content: "The answer is 4." }, finish_reason: "stop" }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      });
    }),
  );

  const result = await provider.chatCompletion({ messages: [{ role: "user", content: "2+2?" }], stream: false });

  assert.equal(sentAuth, "Bearer sk-or-test-key");
  assert.equal(result.content, "The answer is 4.");
  assert.equal(result.usage.totalTokens, 15);
});

test("raises a ProviderHttpError carrying the provider name and status on a non-OK response", async () => {
  const provider = new OpenRouterProvider(
    "sk-or-test",
    "openrouter/auto",
    fakeFetch(() => jsonResponse({ error: "rate_limited" }, false, 429)),
  );

  await assert.rejects(
    provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false }),
    (error: unknown) => {
      assert.ok(error instanceof ProviderHttpError);
      assert.equal(error.provider, "openrouter");
      assert.equal(error.status, 429);
      assert.match(error.message, /openrouter API error 429/);
      return true;
    },
  );
});

test("validateApiKey accepts only OpenRouter-shaped keys", () => {
  const provider = new OpenRouterProvider("sk-or-test");
  assert.equal(provider.validateApiKey("sk-or-v1-abcdefghijklmnopqrstuvwxyz"), true);
  assert.equal(provider.validateApiKey("sk-not-an-openrouter-key"), false);
  assert.equal(provider.validateApiKey("sk-or-short"), false);
});
