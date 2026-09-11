import type { AiProviderStatus } from '@f4w/contracts';

const KNOWN_PROVIDERS = ['anthropic', 'grok', 'gemini', 'deepseek'] as const;
const DEFAULT_MODEL: Record<(typeof KNOWN_PROVIDERS)[number], string> = {
  anthropic: 'claude-sonnet-5',
  grok: 'grok-4',
  gemini: 'gemini-flash-latest',
  deepseek: 'deepseek-chat',
};

/**
 * Read-only mirror of apps/worker/src/main.ts's provider registration —
 * which providers have a key configured, which one AI_PROVIDER selects, and
 * which model each would use. Never reads or returns a key value itself,
 * only presence, so this is safe to expose over the operations API.
 */
export function aiProviderConfig(): {
  defaultProvider: string | null;
  aiProviders: AiProviderStatus[];
} {
  const defaultProvider = process.env.AI_PROVIDER ?? 'anthropic';

  const aiProviders: AiProviderStatus[] = KNOWN_PROVIDERS.map((provider) => {
    const keyEnv = `${provider.toUpperCase()}_API_KEY`;
    // Anthropic's model override is AI_MODEL, not ANTHROPIC_MODEL — a
    // historical naming choice from when it was the only provider (see
    // apps/worker/src/main.ts, which this mirrors).
    const modelEnv =
      provider === 'anthropic' ? 'AI_MODEL' : `${provider.toUpperCase()}_MODEL`;
    const configured = Boolean(process.env[keyEnv]);
    return {
      provider,
      configured,
      isDefault: provider === defaultProvider,
      model: configured
        ? (process.env[modelEnv] ?? DEFAULT_MODEL[provider])
        : null,
    };
  });

  return { defaultProvider, aiProviders };
}
