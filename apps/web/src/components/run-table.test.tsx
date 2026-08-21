import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RunTable } from "./run-table";
import { TooltipProvider } from "./ui/tooltip";

describe("RunTable", () => {
  it("renders accessible run navigation and operational data", () => {
    render(
      <TooltipProvider>
        <RunTable
          runs={[
            {
              runId: "e1b99518-d71b-4522-8090-d3e3291bfa14",
              eventId: "evt-1",
              eventType: "synthetic.platform.ready",
              agentId: "platform.synthetic-readiness",
              agentName: "Platform synthetic readiness",
              agentOwner: "platform-engineering",
              agentVersion: 1,
              state: "COMPLETED",
              riskTier: "TIER_1_OBSERVE_DRAFT",
              correlationId: "corr-1",
              startedAt: "2026-08-21T09:00:00.000Z",
              completedAt: "2026-08-21T09:00:02.000Z",
              errorClass: null,
            },
          ]}
        />
      </TooltipProvider>,
    );
    expect(screen.getByRole("table")).toBeVisible();
    expect(screen.getByText("Platform synthetic readiness")).toBeVisible();
    expect(screen.getByRole("link", { name: /open run/i })).toHaveAttribute(
      "href",
      "/runs/e1b99518-d71b-4522-8090-d3e3291bfa14",
    );
  });
});
