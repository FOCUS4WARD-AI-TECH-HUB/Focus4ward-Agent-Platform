import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isTestIdentityMode, requireServerEnvironment } from "./environment";

export const CONSOLE_ROLES = [
  "administrator",
  "developer",
  "agent-owner",
  "approver",
  "auditor",
  "read-only",
] as const;

export type ConsoleRole = (typeof CONSOLE_ROLES)[number];

export interface ConsoleIdentity {
  subject: string;
  name: string;
  email?: string;
  roles: ConsoleRole[];
  permissions: string[];
  accessToken: string;
  testMode: boolean;
}

const ROLE_PERMISSIONS: Record<ConsoleRole, string[]> = {
  administrator: [
    "operations:read",
    "runs:read",
    "runs:read:sensitive",
    "approvals:read",
    "approvals:write",
  ],
  developer: ["operations:read", "runs:read", "runs:read:sensitive"],
  "agent-owner": ["operations:read", "runs:read"],
  approver: ["operations:read", "runs:read", "approvals:read", "approvals:write"],
  auditor: ["operations:read", "runs:read", "runs:read:sensitive"],
  "read-only": ["operations:read", "runs:read"],
};

export async function getConsoleIdentity(): Promise<ConsoleIdentity> {
  if (isTestIdentityMode()) return getTestIdentity();

  const { getAuth0 } = await import("./auth0");
  const auth0 = await getAuth0();
  const session = await auth0.getSession();
  if (!session) redirect("/auth/login?returnTo=/overview");
  const tokenSet = await auth0.getAccessToken();
  const rolesClaim =
    process.env.AUTH0_ROLES_CLAIM?.trim() || "https://focus4ward.ai/roles";
  const rawRoles = session.user[rolesClaim];
  const roles = Array.isArray(rawRoles)
    ? rawRoles.filter(isConsoleRole)
    : ([] as ConsoleRole[]);

  return {
    subject: String(session.user.sub),
    name: String(session.user.name ?? session.user.email ?? "Console user"),
    ...(typeof session.user.email === "string"
      ? { email: session.user.email }
      : {}),
    roles,
    permissions: roles.flatMap((role) => ROLE_PERMISSIONS[role]),
    accessToken: tokenSet.token,
    testMode: false,
  };
}

async function getTestIdentity(): Promise<ConsoleIdentity> {
  const cookieStore = await cookies();
  const role = cookieStore.get("f4w_test_identity")?.value;
  if (!role || !isConsoleRole(role)) {
    redirect("/test-auth/sign-in");
  }
  return {
    subject: `test|${role}`,
    name: `CI ${role}`,
    email: `${role}@example.test`,
    roles: [role],
    permissions: ROLE_PERMISSIONS[role],
    accessToken: requireServerEnvironment("INTERNAL_API_TOKEN"),
    testMode: true,
  };
}

function isConsoleRole(value: unknown): value is ConsoleRole {
  return (
    typeof value === "string" &&
    (CONSOLE_ROLES as readonly string[]).includes(value)
  );
}
