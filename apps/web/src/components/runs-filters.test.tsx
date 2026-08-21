import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RunsFilters } from "./runs-filters";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("RunsFilters", () => {
  it("writes exact filters to the URL and supports keyboard submission", async () => {
    const user = userEvent.setup();
    render(<RunsFilters values={{}} />);
    await user.type(screen.getByLabelText("Agent ID"), "platform.agent");
    await user.type(screen.getByLabelText("Correlation ID"), "corr-42{enter}");
    expect(push).toHaveBeenLastCalledWith(
      "/runs?agent_id=platform.agent&correlation_id=corr-42",
    );
  });

  it("clears all filters", async () => {
    const user = userEvent.setup();
    render(<RunsFilters values={{ owner: "platform-engineering" }} />);
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByLabelText("Owner")).toHaveValue("");
    expect(push).toHaveBeenLastCalledWith("/runs");
  });
});
