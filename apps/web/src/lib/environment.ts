import "server-only";

export type DeploymentEnvironment =
  "local" | "development" | "test" | "ci" | "staging" | "production";

export function deploymentEnvironment(): DeploymentEnvironment {
  const value = process.env.DEPLOYMENT_ENV ?? "local";
  if (
    !["local", "development", "test", "ci", "staging", "production"].includes(
      value,
    )
  ) {
    throw new Error(`Unsupported DEPLOYMENT_ENV: ${value}`);
  }
  return value as DeploymentEnvironment;
}

export function isTestIdentityMode(): boolean {
  const enabled = process.env.CONSOLE_AUTH_MODE === "test";
  if (enabled && !["test", "ci"].includes(deploymentEnvironment())) {
    throw new Error(
      "Test identity mode is forbidden outside test and CI deployments.",
    );
  }
  return enabled;
}

export function requireServerEnvironment(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is required`);
  return value;
}

export const REQUIRED_AUTH0_SETTINGS = [
  "API_BASE_URL",
  "APP_BASE_URL",
  "AUTH0_DOMAIN",
  "AUTH0_CLIENT_ID",
  "AUTH0_CLIENT_SECRET",
  "AUTH0_SECRET",
  "AUTH0_AUDIENCE",
] as const;

export function validateRuntimeEnvironment(): void {
  const deployment = deploymentEnvironment();
  const authMode = process.env.CONSOLE_AUTH_MODE ?? "auth0";

  if (authMode === "test" && !["test", "ci"].includes(deployment)) {
    throw new Error(
      "CONSOLE_AUTH_MODE=test is allowed only when DEPLOYMENT_ENV is test or ci.",
    );
  }

  if (["staging", "production"].includes(deployment) && authMode !== "auth0") {
    throw new Error(`${deployment} deployments must use Auth0 authentication.`);
  }

  if (authMode !== "auth0") return;

  const missing = REQUIRED_AUTH0_SETTINGS.filter(
    (name) => !process.env[name]?.trim(),
  );
  if (missing.length > 0) {
    throw new Error(
      `Missing required ${deployment} console configuration: ${missing.join(", ")}. ` +
        "Copy .env.example to .env in the repository root and provide the DEV Auth0 values.",
    );
  }
}
