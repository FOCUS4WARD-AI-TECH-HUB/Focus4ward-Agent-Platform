import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RiskBadge, RunStatusBadge } from "./run-badges";

describe("operational badges", () => {
  it("uses clear human labels for status and risk", () => {
    render(
      <>
        <RunStatusBadge state="WAITING_FOR_APPROVAL" />
        <RiskBadge riskTier="TIER_4_MONEY_CONTRACT_LEGAL" />
      </>,
    );
    expect(screen.getByText("Waiting approval")).toBeVisible();
    expect(screen.getByText("Tier 4 · Critical")).toBeVisible();
  });

  it("distinguishes failure presentation from successful presentation", () => {
    const { rerender } = render(<RunStatusBadge state="FAILED" />);
    expect(screen.getByText("Failed")).toHaveClass("text-status-danger");
    rerender(<RunStatusBadge state="COMPLETED" />);
    expect(screen.getByText("Completed")).toHaveClass("text-status-success");
  });
});
