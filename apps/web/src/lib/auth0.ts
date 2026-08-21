import "server-only";
import type { Auth0Client } from "@auth0/nextjs-auth0/server";

let client: Auth0Client | undefined;

export async function getAuth0(): Promise<Auth0Client> {
  if (client) return client;

  const { Auth0Client } = await import("@auth0/nextjs-auth0/server");
  client = new Auth0Client({
    authorizationParameters: {
      audience: process.env.AUTH0_AUDIENCE,
      scope: "openid profile email offline_access",
    },
    enableAccessTokenEndpoint: false,
    signInReturnToPath: "/overview",
    session: {
      rolling: true,
      absoluteDuration: 8 * 60 * 60,
      inactivityDuration: 60 * 60,
    },
  });
  return client;
}
