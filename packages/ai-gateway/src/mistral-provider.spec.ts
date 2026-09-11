import assert from "node:assert/strict";
import { test } from "node:test";
import { MistralProvider } from "./mistral-provider";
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

test("targets Mistral's API host, not OpenAI's", async () => {
  let calledUrl = "";
  const provider = new MistralProvider(
    "mistral-test-key-that-is-long-enough",
    "mistral-small-latest",
    fakeFetch((url) => {
      calledUrl = url;
      return jsonResponse({
        model: "mistral-small-latest",
        choices: [{ message: { content: "hi" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false });
  assert.match(calledUrl, /^https:\/\/api\.mistral\.ai\/v1\/chat\/completions$/);
});

test("sends the API key as a Bearer token and maps the response", async () => {
  let sentAuth: string | undefined;
  const provider = new MistralProvider(
    "mistral-test-key-that-is-long-enough",
    "mistral-small-latest",
    fakeFetch((_url, init) => {
      sentAuth = (init?.headers as Record<string, string>).Authorization;
      return jsonResponse({
        model: "mistral-small-latest",
        choices: [{ message: { content: "The answer is 4." }, finish_reason: "stop" }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      });
    }),
  );

  const result = await provider.chatCompletion({ messages: [{ role: "user", content: "2+2?" }], stream: false });

  assert.equal(sentAuth, "Bearer mistral-test-key-that-is-long-enough");
  assert.equal(result.content, "The answer is 4.");
  assert.equal(result.usage.totalTokens, 15);
});

test("raises a ProviderHttpError carrying the provider name and status on a non-OK response", async () => {
  const provider = new MistralProvider(
    "mistral-test-key-that-is-long-enough",
    "mistral-small-latest",
    fakeFetch(() => jsonResponse({ error: "service_unavailable" }, false, 503)),
  );

  await assert.rejects(
    provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false }),
    (error: unknown) => {
      assert.ok(error instanceof ProviderHttpError);
      assert.equal(error.provider, "mistral");
      assert.equal(error.status, 503);
      return true;
    },
  );
});

test("validateApiKey rejects an obviously-too-short key", () => {
  const provider = new MistralProvider("mistral-test-key-that-is-long-enough");
  assert.equal(provider.validateApiKey("mistral-test-key-that-is-long-enough"), true);
  assert.equal(provider.validateApiKey("short"), false);
});
