import assert from "node:assert/strict";
import { test } from "node:test";
import { GeminiProvider } from "./gemini-provider";

function fakeFetch(handler: (url: string, init?: RequestInit) => Response): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit) => handler(String(input), init)) as typeof fetch;
}

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return { ok, status, statusText: ok ? "OK" : "Error", json: async () => body, text: async () => "" } as Response;
}

test("targets Google's OpenAI-compatible endpoint, not OpenAI's or xAI's", async () => {
  let calledUrl = "";
  const provider = new GeminiProvider(
    "AIzaTestKeyLongEnoughToPass",
    "gemini-flash-latest",
    fakeFetch((url) => {
      calledUrl = url;
      return jsonResponse({
        model: "gemini-flash-latest",
        choices: [{ message: { content: "hi" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      });
    }),
  );

  await provider.chatCompletion({ messages: [{ role: "user", content: "hi" }], stream: false });
  assert.match(calledUrl, /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/openai\/chat\/completions$/);
});

test("reports its own provider name, not a borrowed one", () => {
  const provider = new GeminiProvider("AIzaTestKeyLongEnoughToPass");
  assert.equal(provider.getProviderName(), "gemini");
  assert.equal(provider.getProvider(), "gemini");
});

test("validateApiKey rejects an obviously-too-short key", () => {
  const provider = new GeminiProvider("AIzaTestKeyLongEnoughToPass");
  assert.equal(provider.validateApiKey("short"), false);
  assert.equal(provider.validateApiKey("AIzaSyD-a-plausible-looking-google-key-1234"), true);
});
