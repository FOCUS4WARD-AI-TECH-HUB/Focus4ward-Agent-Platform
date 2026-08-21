import { defineConfig, devices } from "@playwright/test";

const webPort = 4300;
const apiPort = 4310;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${webPort}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    {
      command: `node tests/mock-api.mjs ${apiPort}`,
      url: `http://127.0.0.1:${apiPort}/v1/health/live`,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: `pnpm build && pnpm start --hostname 127.0.0.1 --port ${webPort}`,
      url: `http://localhost:${webPort}/api/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
      env: {
        DEPLOYMENT_ENV: "ci",
        CONSOLE_AUTH_MODE: "test",
        API_BASE_URL: `http://127.0.0.1:${apiPort}`,
        INTERNAL_API_TOKEN: "ci-web-internal-token",
      },
    },
  ],
});
