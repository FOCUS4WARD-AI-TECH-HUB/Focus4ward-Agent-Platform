import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assertRunTransition, canTransitionRun } from "./run-state";

describe("workflow run state machine", () => {
  it("allows the normal draft-only path", () => {
    const path = [
      "RECEIVED",
      "VALIDATING",
      "PROCESSING",
      "WAITING_FOR_APPROVAL",
      "APPROVED",
      "EXECUTING",
      "VERIFYING",
      "COMPLETED",
    ] as const;

    for (let index = 0; index < path.length - 1; index += 1) {
      assert.equal(canTransitionRun(path[index]!, path[index + 1]!), true);
    }
  });

  it("keeps terminal states terminal", () => {
    assert.equal(canTransitionRun("COMPLETED", "PROCESSING"), false);
    assert.equal(canTransitionRun("REJECTED", "APPROVED"), false);
    assert.equal(canTransitionRun("CANCELLED", "EXECUTING"), false);
  });

  it("rejects bypassing approval", () => {
    assert.throws(
      () => assertRunTransition("WAITING_FOR_APPROVAL", "EXECUTING"),
      /Illegal workflow run transition/,
    );
  });
});
