import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { isTestIdentityMode, validateRuntimeEnvironment } from "./environment";

const AUTH0_SETTINGS = {
  API_BASE_URL: "http://127.0.0.1:3001",
  APP_BASE_URL: "http://localhost:3000",
  AUTH0_DOMAIN: "tenant.eu.auth0.com",
  AUTH0_CLIENT_ID: "client-id",
  AUTH0_CLIENT_SECRET: "client-secret",
  AUTH0_SECRET: "session-secret",
  AUTH0_AUDIENCE: "https://api.dev.focus4ward.ai",
};

const MANAGED = [
  "DEPLOYMENT_ENV",
  "CONSOLE_AUTH_MODE",
  ...Object.keys(AUTH0_SETTINGS),
];

let original: Record<string, string | undefined>;

beforeEach(() => {
  original = Object.fromEntries(MANAGED.map((n) => [n, process.env[n]]));
  for (const name of MANAGED) delete process.env[name];
});

afterEach(() => {
  for (const [name, value] of Object.entries(original)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

describe("validateRuntimeEnvironment", () => {
  it("requires Auth0 settings in every deployment that uses Auth0", () => {
    process.env.DEPLOYMENT_ENV = "local";

    expect(() => validateRuntimeEnvironment()).toThrow(
      /Missing required local console configuration: .*AUTH0_DOMAIN/,
    );
  });

  it("accepts a fully configured Auth0 deployment", () => {
    process.env.DEPLOYMENT_ENV = "local";
    Object.assign(process.env, AUTH0_SETTINGS);

    expect(() => validateRuntimeEnvironment()).not.toThrow();
  });

  it("treats a blank setting as missing", () => {
    process.env.DEPLOYMENT_ENV = "local";
    Object.assign(process.env, AUTH0_SETTINGS, { AUTH0_SECRET: "   " });

    expect(() => validateRuntimeEnvironment()).toThrow(/AUTH0_SECRET/);
  });

  it("does not require Auth0 settings for the gated test identity mode", () => {
    process.env.DEPLOYMENT_ENV = "ci";
    process.env.CONSOLE_AUTH_MODE = "test";

    expect(() => validateRuntimeEnvironment()).not.toThrow();
  });

  it("rejects test identity mode outside test and CI deployments", () => {
    process.env.DEPLOYMENT_ENV = "local";
    process.env.CONSOLE_AUTH_MODE = "test";

    expect(() => validateRuntimeEnvironment()).toThrow(
      /allowed only when DEPLOYMENT_ENV is test or ci/,
    );
  });

  it("rejects production deployments that do not use Auth0", () => {
    process.env.DEPLOYMENT_ENV = "production";
    process.env.CONSOLE_AUTH_MODE = "none";

    expect(() => validateRuntimeEnvironment()).toThrow(
      /production deployments must use Auth0 authentication/,
    );
  });
});

describe("isTestIdentityMode", () => {
  it("stays disabled by default", () => {
    process.env.DEPLOYMENT_ENV = "local";

    expect(isTestIdentityMode()).toBe(false);
  });

  it("refuses to enable outside test and CI deployments", () => {
    process.env.DEPLOYMENT_ENV = "staging";
    process.env.CONSOLE_AUTH_MODE = "test";

    expect(() => isTestIdentityMode()).toThrow(
      /forbidden outside test and CI deployments/,
    );
  });
});
