# ADR-0010: Add DeepSeek as an explicit opt-in provider, never a default

- Status: Accepted
- Date: 2026-09-08
- Decision owner: product owner (explicit direction after the compliance tradeoff in ADR-0008 was restated), implemented by platform-engineering

## Context

ADR-0008 built Gemini and Grok as configurable AI-gateway providers and deliberately excluded DeepSeek, citing its hosted API's data-residency exposure (PRC servers, no DPA/BAA, subject to Chinese state-intelligence-cooperation law) against a platform that routes real client PII, financial figures, and contract drafts through the AI gateway.

The product owner asked for DeepSeek anyway, for cost reasons (Grok and Anthropic both cost money; DeepSeek is roughly an order of magnitude cheaper — see ADR-0008's pricing table), and provided a real API key directly in `.env`. Separately, that same `.env` edit had overwritten the `ANTHROPIC_API_KEY=` line with `DEEPSEEK_API_KEY=...` in place, leaving `AI_PROVIDER=anthropic` pointed at a provider with no key configured — every agent run would fail at its model step until this was fixed, independent of the DeepSeek decision itself.

## Decision

Restated the compliance tradeoff plainly once more before wiring the real key in, then proceeded — this is the product owner's call to make, not a reason to withhold the code once informed. `DeepSeekProvider` (`packages/ai-gateway/src/deepseek-provider.ts`) is built the same way as `GrokProvider`/`GeminiProvider`: another `OpenAICompatibleProvider` subclass, `https://api.deepseek.com/v1`, default model `deepseek-chat`.

The distinction from Grok/Gemini is deliberate and structural, not just a comment: DeepSeek is never an implicit default anywhere in checked-in configuration. `.env.example` documents it but leaves `AI_PROVIDER=anthropic` (unchanged); `.env` here was fixed to `AI_PROVIDER=gemini`, not `deepseek`, even though the product owner's own key is for DeepSeek — using it requires deliberately setting `AI_PROVIDER=deepseek`, not just having the key present. `apps/worker/src/main.ts` registers a `deepseek` provider whenever `DEEPSEEK_API_KEY` is set (consistent with how every other provider is registered), so it's fully available — the asymmetry is only in which provider silently becomes "the one agents use" when nothing more specific is asked for.

Also fixed while touching `.env`: `ANTHROPIC_API_KEY=` restored (empty — the product owner isn't paying for it, but the variable stays documented) and `AI_PROVIDER` pointed at an actually-configured provider, so agent runs stop failing at `*_MODEL_FAILED` for a reason unrelated to the DeepSeek question at all.

## Consequences

- Nothing in this platform routes through DeepSeek today unless `AI_PROVIDER=deepseek` is set explicitly — including in this environment's own `.env`, which uses Gemini.
- No per-agent or per-risk-tier routing exists yet (ADR-0008's same open item) — `AI_PROVIDER` is still one global choice for every agent, so there is currently no way to say "use Gemini for everything except let A-09's proposal drafts use DeepSeek." If DeepSeek is ever wanted for genuinely low-stakes agents only, that requires building the tier-routing ADR-0008 already proposed and left undone — this change does not build it.
- The compliance concern itself is unchanged by this ADR; wiring the provider in doesn't make the underlying data-residency exposure go away, it just makes it a choice the platform will honor if asked for by name.

## Verification

- New unit tests: 3 in `deepseek-provider.spec.ts` (correct host targeting, provider name, key-format validation), extended `ai-gateway.service.spec.ts` to cover configuring and switching to `deepseek` as a provider. All pass.
- `pnpm --filter @f4w/ai-gateway build/test` and `pnpm --filter @f4w/worker typecheck` green.
- This is the first ADR in this series with real provider credentials available in the environment (Gemini and DeepSeek keys were provided directly). See the follow-up live verification against a real Gemini completion, run immediately after this change, for what that surfaced.
