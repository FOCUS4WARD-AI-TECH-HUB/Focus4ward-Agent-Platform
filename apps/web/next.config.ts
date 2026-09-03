import { config as loadDotenv } from "dotenv";
import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const workspaceRoot = fileURLToPath(new URL("../..", import.meta.url));

// Next only reads .env files from apps/web, but this monorepo keeps a single
// .env at the workspace root that the API and worker share. Load it here so
// `next dev`/`next build` see the same configuration the backend does. This
// never overwrites an already-defined variable, so the real environment and
// any apps/web/.env.local still take precedence. The workspace root is absent
// from the Docker build context, where configuration arrives as real
// environment variables instead.
loadDotenv({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
  quiet: true,
});

validateBuildEnvironment();

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: workspaceRoot,
  outputFileTracingIncludes: {
    "/*": ["node_modules/@swc/helpers/**/*"],
  },
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
};

function validateBuildEnvironment() {
  const deployment = process.env.DEPLOYMENT_ENV ?? "local";
  const authMode = process.env.CONSOLE_AUTH_MODE ?? "auth0";
  if (authMode === "test" && !["test", "ci"].includes(deployment)) {
    throw new Error(
      "CONSOLE_AUTH_MODE=test is allowed only when DEPLOYMENT_ENV is test or ci.",
    );
  }

  if (["staging", "production"].includes(deployment)) {
    const required = [
      "API_BASE_URL",
      "AUTH0_DOMAIN",
      "AUTH0_CLIENT_ID",
      "AUTH0_CLIENT_SECRET",
      "AUTH0_SECRET",
      "AUTH0_AUDIENCE",
      "APP_BASE_URL",
    ];
    const missing = required.filter((name) => !process.env[name]?.trim());
    if (missing.length > 0) {
      throw new Error(
        `Missing required ${deployment} console configuration: ${missing.join(", ")}`,
      );
    }
    if (authMode !== "auth0") {
      throw new Error(
        `${deployment} deployments must use Auth0 authentication.`,
      );
    }
  }
}

export default nextConfig;
