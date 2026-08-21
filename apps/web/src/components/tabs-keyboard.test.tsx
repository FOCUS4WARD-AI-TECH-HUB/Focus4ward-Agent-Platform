import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

describe("run detail tabs", () => {
  it("moves between tab panels with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="steps">
        <TabsList>
          <TabsTrigger value="steps">Steps</TabsTrigger>
          <TabsTrigger value="audit">Audit</TabsTrigger>
        </TabsList>
        <TabsContent value="steps">Step records</TabsContent>
        <TabsContent value="audit">Audit records</TabsContent>
      </Tabs>,
    );
    screen.getByRole("tab", { name: "Steps" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Audit" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Audit records")).toBeVisible();
  });
});
