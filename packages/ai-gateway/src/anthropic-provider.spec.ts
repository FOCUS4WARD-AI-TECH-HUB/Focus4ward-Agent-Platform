import assert from "node:assert/strict";
import { test } from "node:test";
import { AnthropicProvider } from "./anthropic-provider";

test("defaults to a current model, not a retired one", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  // The default is private; getAvailableModels is the public contract and
  // must not advertise models that no longer exist.
  return provider.getAvailableModels().then((models) => {
    assert.ok(models.length > 0);
    for (const model of models) {
      assert.doesNotMatch(
        model,
        /^claude-(3|2|instant)/,
        `${model} is a retired model line`,
      );
    }
  });
});

test("lifts system messages into the top-level system parameter", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  const { messages, system } = provider.convertMessages([
    { role: "system", content: "You are a brief writer." },
    { role: "user", content: "Write today's brief." },
  ]);

  assert.equal(system, "You are a brief writer.");
  assert.deepEqual(messages, [
    { role: "user", content: "Write today's brief." },
  ]);
});

test("does not leak the system prompt into the user turn", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  const { messages } = provider.convertMessages([
    { role: "system", content: "SECRET-INSTRUCTION" },
    { role: "user", content: "Hello" },
  ]);

  assert.equal(messages[0].content, "Hello");
  assert.doesNotMatch(messages[0].content, /SECRET-INSTRUCTION/);
});

test("joins multiple system messages, since the API accepts only one", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  const { system } = provider.convertMessages([
    { role: "system", content: "First." },
    { role: "system", content: "Second." },
    { role: "user", content: "Go" },
  ]);

  assert.equal(system, "First.\n\nSecond.");
});

test("returns undefined system when no system message is present", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  const { system, messages } = provider.convertMessages([
    { role: "user", content: "Hello" },
    { role: "assistant", content: "Hi" },
    { role: "user", content: "Again" },
  ]);

  assert.equal(system, undefined);
  assert.equal(messages.length, 3);
});

test("rejects an api key that is not an Anthropic key", () => {
  const provider = new AnthropicProvider("sk-ant-test");
  assert.equal(provider.validateApiKey("sk-proj-something-openai-shaped"), false);
  assert.equal(provider.validateApiKey("short"), false);
  assert.equal(
    provider.validateApiKey("sk-ant-api03-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"),
    true,
  );
});
