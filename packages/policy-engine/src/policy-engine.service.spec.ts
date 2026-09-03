import assert from "node:assert/strict";
import { test } from "node:test";
import { PolicyEngineService } from "./policy-engine.service";
import type { PolicyCheck } from "./policy-definitions";

function check(overrides: Partial<PolicyCheck> = {}): PolicyCheck {
  return {
    eventType: "schedule.daily_brief.due",
    sensitivity: "INTERNAL",
    source: "scheduler",
    sourceAccount: "scheduler-system",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    context: {},
    ...overrides,
  };
}

test("tier 1 may draft without approval", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({ riskTier: "TIER_1_OBSERVE_DRAFT", context: {} }),
  );

  assert.equal(decision.allowed, true);
  assert.equal(decision.requiresApproval, false);
});

test("tier 1 may not take an external action", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({
      riskTier: "TIER_1_OBSERVE_DRAFT",
      context: { actionKind: "external_action_requested" },
    }),
  );

  assert.equal(decision.allowed, false);
});

test("tier 2 auto-allows internal sensitivity", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({ riskTier: "TIER_2_INTERNAL_EFFECT", sensitivity: "INTERNAL" }),
  );

  assert.equal(decision.allowed, true);
  assert.equal(decision.requiresApproval, false);
});

test("tier 2 requires approval for confidential data", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({ riskTier: "TIER_2_INTERNAL_EFFECT", sensitivity: "CONFIDENTIAL" }),
  );

  assert.equal(decision.requiresApproval, true);
});

test("tier 2 requires approval for restricted data", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({ riskTier: "TIER_2_INTERNAL_EFFECT", sensitivity: "RESTRICTED" }),
  );

  assert.equal(decision.requiresApproval, true);
});

test("tier 3 always requires approval for an external action", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({
      riskTier: "TIER_3_EXTERNAL_SENSITIVE",
      context: { actionKind: "external_action" },
    }),
  );

  assert.equal(decision.requiresApproval, true);
  assert.equal(decision.allowed, true);
});

test("tier 4 escalates rather than merely asking for approval", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({
      riskTier: "TIER_4_MONEY_CONTRACT_LEGAL",
      context: { actionKind: "any_action" },
    }),
  );

  assert.equal(decision.escalationRequired, true);
});

/**
 * Regression: the decision cache keyed only on
 * eventType/sensitivity/source/riskTier, so two checks differing only by
 * context.actionKind collided. A harmless draft-only run cached "allowed",
 * and the next run that actually requested an external action got that
 * cached allow instead of the tier-1 deny — the cache silently defeated the
 * policy engine.
 */
test("caching does not let a draft decision authorise an external action", async () => {
  const engine = new PolicyEngineService();
  const base = {
    riskTier: "TIER_1_OBSERVE_DRAFT" as const,
    eventType: "campaign.brief.approved",
    sensitivity: "INTERNAL" as const,
    source: "workbook-gateway",
  };

  const draft = await engine.evaluatePolicy(check({ ...base, context: {} }));
  assert.equal(draft.allowed, true);

  const external = await engine.evaluatePolicy(
    check({ ...base, context: { actionKind: "external_action_requested" } }),
  );

  assert.equal(
    external.allowed,
    false,
    "tier 1 external action must be denied even after a draft decision was cached",
  );
});

test("caching does not let an approval-gated decision leak to another action kind", async () => {
  const engine = new PolicyEngineService();
  const base = {
    riskTier: "TIER_4_MONEY_CONTRACT_LEGAL" as const,
    eventType: "crm.opportunity.stage.proposal",
    sensitivity: "CONFIDENTIAL" as const,
    source: "workbook-gateway",
  };

  const escalated = await engine.evaluatePolicy(
    check({ ...base, context: { actionKind: "any_action" } }),
  );
  assert.equal(escalated.escalationRequired, true);

  // A different action kind must be evaluated on its own merits, not served
  // the cached escalation.
  const other = await engine.evaluatePolicy(
    check({ ...base, context: { actionKind: "unrelated_probe" } }),
  );
  assert.equal(other.escalationRequired, false);
});

test("events from a restricted source require approval", async () => {
  const engine = new PolicyEngineService();
  const decision = await engine.evaluatePolicy(
    check({ riskTier: "TIER_3_EXTERNAL_SENSITIVE", source: "third-party" }),
  );

  assert.equal(decision.requiresApproval, true);
});

test("an unknown risk tier combination is allowed but says so explicitly", async () => {
  const engine = new PolicyEngineService([]);
  const decision = await engine.evaluatePolicy(check());

  assert.equal(decision.allowed, true);
  assert.match(decision.reason, /No applicable policy rules/);
});
