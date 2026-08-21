import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ApiErrorState, EmptyState } from "./operation-state";

describe("operational states", () => {
  it("explains an empty result", () => {
    render(
      <EmptyState
        title="No matching runs"
        description="Broaden the filters."
      />,
    );
    expect(
      screen.getByRole("heading", { name: "No matching runs" }),
    ).toBeVisible();
    expect(screen.getByText("Broaden the filters.")).toBeVisible();
  });

  it("surfaces outage context and request references", () => {
    render(
      <ApiErrorState offline message="Connection failed" requestId="req-123" />,
    );
    expect(screen.getByText("Operations API unavailable")).toBeVisible();
    expect(screen.getByText("Request req-123")).toBeVisible();
  });
});
