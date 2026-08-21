import { expect, test } from "@playwright/test";

test("real Auth0 session can read staging operations", async ({ page }) => {
  await page.goto("/overview");
  await expect(page).toHaveURL(/\/overview/);
  await expect(
    page.getByRole("heading", { name: "Operational overview" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Runs", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Runs" })).toBeVisible();
});
