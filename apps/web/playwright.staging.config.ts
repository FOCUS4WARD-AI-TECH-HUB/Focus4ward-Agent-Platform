import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/staging",
  timeout: 30_000,
  use: {
    baseURL:
      process.env.STAGING_BASE_URL ?? "https://ops-staging.focus4ward.ai",
    storageState: process.env.STAGING_STORAGE_STATE,
    ...devices["Desktop Chrome"],
  },
});
