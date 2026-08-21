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
    throw new Error(`${deployment} deployments must use Auth0 authentication.`);
  }
}

await import("./apps/web/server.js");
