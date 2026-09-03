# ADR-0004: Route every agent's copy through the AI gateway

- Status: Accepted
- Date: 2026-08-31
- Decision owner: platform-engineering (direction given by the product owner)
- Amends: ADR-0003, whose "ai-gateway remains uncalled" consequence no longer holds

## Context

ADR-0003 left `@f4w/ai-gateway` implemented but with zero call sites: every
one of the 14 agents produced copy from hardcoded heuristics, so the
platform ran AI agents that never called a model. The product owner asked
for the gateway wired fully live rather than left behind a mock fallback.

Reading the provider before wiring it surfaced three defects that would have
shipped the moment a key was added:

1. Its model list was entirely Claude 3/3.5-era and it defaulted to
   `claude-3-5-sonnet-20241022` — every agent would have called a retired
   model.
2. `convertMessages` folded the system prompt into the first user turn
   instead of using the Messages API's top-level `system` parameter, so each
   agent's standing instruction and autonomy boundary arrived as user text.
3. `isAvailable()` probed by sending a real billable completion, so a health
   check cost money.

## Decision

The provider now defaults to `claude-sonnet-5` and advertises the current
lineup (`claude-opus-5`, `claude-sonnet-5`, `claude-fable-5`,
`claude-haiku-4-5-20251001`); `system` is passed as its own top-level
parameter; and `isAvailable()` uses `/v1/messages/count_tokens`, which
exercises the same auth and model routing without being billed.

`apps/worker/src/agent-runner.ts` calls the gateway at the execute step.
The split of responsibilities is deliberate:

- the per-agent generator remains the **data layer** — still synthetic, per
  ADR-0003, and still the only source of facts;
- the gateway is the **language layer**, turning that data into the final
  copy;
- `minimumNecessaryContext()` bounds what the model sees to the run's
  routing and classification facts (agent, event type, source, sensitivity,
  risk tier). The raw event payload is never sent. This makes the
  architecture diagram's "minimum-necessary context" stage real rather than
  aspirational.

Each agent carries a `systemPrompt` stating its role and the autonomy
boundary from the Implementation Pack's section 7 — A-09 is told it may not
vary a term or price, A-03 that it may not move a deal to Won, and so on.
A shared house rule forbids inventing figures, names, dates, commitments or
legal terms, and requires the agent to say when source data is missing
rather than fill the gap.

Configuration follows the existing `DATABASE_URL` convention:
`ANTHROPIC_API_KEY` is required and fails closed at worker startup when
`NODE_ENV=production`. Locally the worker still starts without a key, but
each run then fails at its model step (`*_MODEL_FAILED`) and records why.
There is deliberately no mock fallback: silently emitting un-modelled output
that looks model-generated is the exact misrepresentation this platform
exists to prevent.

## Consequences

- Every agent run now costs money and produces nondeterministic output. Runs
  are still gated by policy and approval beforehand, so a Tier 3 or 4 action
  is reviewed by a human before anything leaves the platform — but reviewers
  are now reviewing generated prose, not fixed templates.
- A model outage or rate limit fails the run rather than degrading it. The
  failure is recorded in run history like any other delivery failure.
- Prompt-injection surface: agents summarise data that will, once real
  connectors exist, include third-party content (inbound mail for A-13,
  transcripts for A-05/A-10). The system prompt's grounding rules are not a
  security control. Before any real connector is enabled, the untrusted
  portion of a prompt needs to be delimited and treated as data — that work
  is not in this ADR.
- `ai-gateway`'s rate limiter is per-process and in-memory, so it does not
  bound spend across multiple workers.

## Verification

- 6 new unit tests in `packages/ai-gateway/src/anthropic-provider.spec.ts`
  (the package's first): the advertised models contain no retired line, the
  system prompt is lifted out of the user turn and never leaks into it,
  multiple system messages join, and key validation rejects non-Anthropic
  keys.
- Both `ai-gateway` and `policy-engine` needed `"types": ["node"]` added to
  their tsconfigs before any test could compile — the reason those packages
  had reported "0 tests" indefinitely rather than failing loudly.
- Full `pnpm check`: 75/75 tasks green.
- Not verified: an actual live completion. No `ANTHROPIC_API_KEY` exists in
  this environment, so the request path beyond request construction is
  untested against the real API. Add the key and run one agent end to end
  before relying on it.
