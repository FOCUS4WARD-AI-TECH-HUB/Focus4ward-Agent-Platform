import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function signIn(page: Page, role = "read-only") {
  await page.goto("/overview");
  await expect(page).toHaveURL(/\/test-auth\/sign-in/);
  await page.getByRole("link", { name: `Continue as ${role}` }).click();
  await expect(page).toHaveURL(/\/overview/);
}

async function openRunsFromNavigation(page: Page) {
  if ((page.viewportSize()?.width ?? 1280) < 1024) {
    await page.getByRole("button", { name: "Open navigation" }).click();
  }
  await page
    .locator("a:visible")
    .filter({ hasText: /^Runs$/ })
    .first()
    .click();
}

test("redirects unauthenticated users to the gated identity page", async ({
  page,
}) => {
  await page.goto("/runs");
  await expect(page).toHaveURL(/\/test-auth\/sign-in/);
  await expect(
    page.getByRole("heading", { name: "CI identity gateway" }),
  ).toBeVisible();
});

test("authorized users navigate from overview to a complete run", async ({
  page,
}) => {
  await signIn(page);
  await expect(
    page.getByRole("heading", { name: "Operational overview" }),
  ).toBeVisible();
  await expect(page.getByText("Total runs")).toBeVisible();
  await openRunsFromNavigation(page);
  await expect(page.getByRole("heading", { name: "Runs" })).toBeVisible();
  await page
    .getByRole("link", { name: /open run/i })
    .first()
    .click();
  await expect(page.getByText("Lifecycle")).toBeVisible();
  await expect(page.getByRole("tab", { name: /Audit/ })).toBeVisible();
});

test("filters and opaque cursor pagination remain URL-backed", async ({
  page,
}) => {
  await signIn(page);
  await page.goto("/runs");
  await page.getByLabel("Agent ID").fill("platform.synthetic-readiness");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/agent_id=platform.synthetic-readiness/);
  await page.getByRole("link", { name: /Next/ }).click();
  await expect(page).toHaveURL(/cursor=ci-page-2/);
});

test("basic readers see explicit redaction while auditors see sensitive detail", async ({
  page,
}) => {
  await signIn(page, "read-only");
  await page.goto("/runs/e1b99518-d71b-4522-8090-d3e3291bfa14");
  await expect(page.getByText("Sensitive fields are redacted")).toBeVisible();
  await page.context().clearCookies();
  await page.goto("/test-auth/login?role=auditor&returnTo=/overview");
  await expect(page).toHaveURL(/\/overview/);
  await expect
    .poll(
      async () =>
        (await page.context().cookies()).find(
          (cookie) => cookie.name === "f4w_test_identity",
        )?.value,
    )
    .toBe("auditor");
  await page.goto("/runs/e1b99518-d71b-4522-8090-d3e3291bfa14");
  await expect(page.getByText("Sensitive fields are redacted")).toHaveCount(0);
  await expect(page.getByText(/"provider": "synthetic"/)).toBeVisible();
});

test("API outages render a recoverable operational state", async ({ page }) => {
  await signIn(page);
  await page.goto("/runs?agent_id=simulate-outage");
  await expect(page.getByText("Synthetic API outage")).toBeVisible();
  await expect(page.getByText("Request mock-request-id")).toBeVisible();
});

test("mobile navigation exposes both operational destinations", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "mobile project only");
  await signIn(page);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("navigation", { name: "Primary" }).last(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Runs", exact: true }).last(),
  ).toBeVisible();
});

for (const path of [
  "/test-auth/sign-in",
  "/overview",
  "/runs",
  "/runs/e1b99518-d71b-4522-8090-d3e3291bfa14",
]) {
  test(`@a11y ${path} has no serious or critical violations`, async ({
    page,
  }) => {
    if (path !== "/test-auth/sign-in") await signIn(page);
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const violations = results.violations.filter(
      (item) => item.impact === "serious" || item.impact === "critical",
    );
    expect(violations).toEqual([]);
  });
}
