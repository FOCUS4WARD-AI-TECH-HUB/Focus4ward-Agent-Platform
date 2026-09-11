import assert from "node:assert/strict";
import { test } from "node:test";
import { GrokProvider } from "./grok-provider";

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

test("targets xAI's API host, not OpenAI's", async () => {
  let calledUrl = "";
  const provider = new GrokProvider(
    "xai-test",
    "grok-4",
    fakeFetch((url) => {
      calledUrl = url;
      return jsonResponse({
        model: "grok-4",
        choices: [{ message: { content: "hi" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false });
  assert.match(calledUrl, /^https:\/\/api\.x\.ai\/v1\/chat\/completions$/);
});

test("sends the API key as a Bearer token and maps the response", async () => {
  let sentAuth: string | undefined;
  const provider = new GrokProvider(
    "xai-test-key",
    "grok-4",
    fakeFetch((_url, init) => {
      sentAuth = (init?.headers as Record<string, string>).Authorization;
      return jsonResponse({
        model: "grok-4",
        choices: [{ message: { content: "The answer is 4." }, finish_reason: "stop" }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      });
    }),
  );

  const result = await provider.chatCompletion({ messages: [{ role: "user", content: "2+2?" }], stream: false });

  assert.equal(sentAuth, "Bearer xai-test-key");
  assert.equal(result.content, "The answer is 4.");
  assert.equal(result.usage.totalTokens, 15);
  assert.equal(result.finishReason, "stop");
});

test("uses ?? so a temperature of exactly 0 is preserved, not silently replaced", async () => {
  let sentBody: Record<string, unknown> = {};
  const provider = new GrokProvider(
    "xai-test",
    "grok-4",
    fakeFetch((_url, init) => {
      sentBody = JSON.parse(String(init?.body));
      return jsonResponse({
        model: "grok-4",
        choices: [{ message: { content: "ok" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], temperature: 0, stream: false });
  assert.equal(sentBody.temperature, 0);
});

test("raises a clear error on a non-OK response instead of throwing on undefined fields", async () => {
  const provider = new GrokProvider(
    "xai-test",
    "grok-4",
    fakeFetch(() => jsonResponse({ error: "invalid_api_key" }, false, 401)),
  );

  await assert.rejects(
    provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false }),
    /grok API error 401/,
  );
});

test("validateApiKey accepts only xAI-shaped keys", () => {
  const provider = new GrokProvider("xai-test");
  assert.equal(provider.validateApiKey("xai-abcdefghijklmnopqrstuvwxyz"), true);
  assert.equal(provider.validateApiKey("sk-not-an-xai-key-at-all"), false);
  assert.equal(provider.validateApiKey("xai-short"), false);
});

test("getAvailableModels returns an empty list rather than throwing when the call fails", async () => {
  const provider = new GrokProvider(
    "xai-test",
    "grok-4",
    fakeFetch(() => jsonResponse({}, false, 500)),
  );
  assert.deepEqual(await provider.getAvailableModels(), []);
});
