import assert from "node:assert/strict";
import { test } from "node:test";
import { EventFollowupAgentDefinition } from "./event-followup-agent";

/**
 * Regression guard for the exact class of bug found in A-13
 * (docs/adrs/0007): a risk-tier/step misclassification that let a send
 * bypass approval. A-02's own spec requirement — "send timing and message
 * segments need human review before anything goes out" — depends on both
 * of these staying true.
 */
test("is classified TIER_3_EXTERNAL_SENSITIVE, so the platform's tier-3-approval-required policy rule always applies", () => {
  assert.equal(EventFollowupAgentDefinition.riskTier, "TIER_3_EXTERNAL_SENSITIVE");
});

test("the send step requires approval with no exceptions", () => {
  const sendStep = EventFollowupAgentDefinition.steps.find((step) => step.stepType === "FOLLOWUP_SEND");
  assert.ok(sendStep, "expected a FOLLOWUP_SEND step");
  assert.equal(sendStep?.requiresApproval, true);
});

test("no step before FOLLOWUP_SEND requires approval on its own (approval gates the send, not the draft)", () => {
  const priorSteps = EventFollowupAgentDefinition.steps.filter((step) => step.stepType !== "FOLLOWUP_SEND");
  assert.ok(priorSteps.every((step) => step.requiresApproval === false));
});
