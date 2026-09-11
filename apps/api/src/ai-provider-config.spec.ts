import { aiProviderConfig } from './ai-provider-config';

const PROVIDER_ENV_KEYS = [
  'AI_PROVIDER',
  'ANTHROPIC_API_KEY',
  'AI_MODEL',
  'GROK_API_KEY',
  'GROK_MODEL',
  'GEMINI_API_KEY',
  'GEMINI_MODEL',
  'DEEPSEEK_API_KEY',
  'DEEPSEEK_MODEL',
] as const;

describe('aiProviderConfig', () => {
  const originalValues = Object.fromEntries(
    PROVIDER_ENV_KEYS.map((key) => [key, process.env[key]]),
  );

  afterEach(() => {
    for (const key of PROVIDER_ENV_KEYS) {
      const original = originalValues[key];
      if (original === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = original;
      }
    }
  });

  it('reports presence only, never the key value itself', () => {
    for (const key of PROVIDER_ENV_KEYS) delete process.env[key];
    process.env.GEMINI_API_KEY = 'super-secret-value';

    const { aiProviders } = aiProviderConfig();
    const gemini = aiProviders.find((p) => p.provider === 'gemini');
    expect(gemini?.configured).toBe(true);
    expect(JSON.stringify(aiProviders)).not.toContain('super-secret-value');
  });

  it('marks unconfigured providers with a null model', () => {
    for (const key of PROVIDER_ENV_KEYS) delete process.env[key];

    const { aiProviders } = aiProviderConfig();
    for (const status of aiProviders) {
      expect(status.configured).toBe(false);
      expect(status.model).toBeNull();
    }
  });

  it('flags exactly the provider named by AI_PROVIDER as the default', () => {
    for (const key of PROVIDER_ENV_KEYS) delete process.env[key];
    process.env.AI_PROVIDER = 'gemini';
    process.env.GEMINI_API_KEY = 'key';

    const { defaultProvider, aiProviders } = aiProviderConfig();
    expect(defaultProvider).toBe('gemini');
    expect(aiProviders.filter((p) => p.isDefault)).toEqual([
      expect.objectContaining({ provider: 'gemini' }),
    ]);
  });

  it('falls back to a provider-specific model when no override is set', () => {
    for (const key of PROVIDER_ENV_KEYS) delete process.env[key];
    process.env.DEEPSEEK_API_KEY = 'key';

    const { aiProviders } = aiProviderConfig();
    const deepseek = aiProviders.find((p) => p.provider === 'deepseek');
    expect(deepseek?.model).toBe('deepseek-chat');
  });

  it("reads anthropic's model override from AI_MODEL, not ANTHROPIC_MODEL", () => {
    for (const key of PROVIDER_ENV_KEYS) delete process.env[key];
    process.env.ANTHROPIC_API_KEY = 'key';
    process.env.AI_MODEL = 'claude-opus-5';

    const { aiProviders } = aiProviderConfig();
    const anthropic = aiProviders.find((p) => p.provider === 'anthropic');
    expect(anthropic?.model).toBe('claude-opus-5');
  });
});
