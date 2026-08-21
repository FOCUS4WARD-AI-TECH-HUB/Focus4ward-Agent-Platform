# Focus4ward Operations Console

The Phase 1 console is a read-only Next.js application for operational overview, run search, and full run inspection. All protected NestJS reads happen on the Next.js server; API tokens are never sent to browser code.

## Auth0 environment setup

Create a separate Auth0 tenant for DEV, STAGING, and PRODUCTION. In each tenant:

1. Create a **Regular Web Application** for the console.
2. Create an API with the environment-specific audience used by `AUTH0_AUDIENCE`.
3. Enable RBAC and **Add Permissions in the Access Token** on that API.
4. Add `operations:read`, `runs:read`, and `runs:read:sensitive` permissions.
5. Create the roles below and assign permissions exactly as shown.
6. Configure the tenant authentication policy to require MFA or a passkey for every console user. Do not rely on an administrator-only conditional rule.
7. Add the application callback and logout URLs.

| Role            | Permissions                    |
| --------------- | ------------------------------ |
| `administrator` | all three permissions          |
| `developer`     | all three permissions          |
| `auditor`       | all three permissions          |
| `agent-owner`   | `operations:read`, `runs:read` |
| `approver`      | `operations:read`, `runs:read` |
| `read-only`     | `operations:read`, `runs:read` |

The default namespaced role claim is `https://focus4ward.ai/roles`; override it with `AUTH0_ROLES_CLAIM` in both API and web environments if an Auth0 Action emits another claim.

Register these URLs per application:

| Environment | Base URL                            | Callback                                          | Logout                              |
| ----------- | ----------------------------------- | ------------------------------------------------- | ----------------------------------- |
| DEV         | `http://localhost:3000`             | `http://localhost:3000/auth/callback`             | `http://localhost:3000`             |
| STAGING     | `https://ops-staging.focus4ward.ai` | `https://ops-staging.focus4ward.ai/auth/callback` | `https://ops-staging.focus4ward.ai` |
| PRODUCTION  | `https://ops.focus4ward.ai`         | `https://ops.focus4ward.ai/auth/callback`         | `https://ops.focus4ward.ai`         |

Generate `AUTH0_SECRET` with `openssl rand -hex 32`. Never reuse application credentials or session secrets across tenants.

## Local startup

From the repository root, copy `.env.example` to `.env`, then provide the DEV Auth0 values.
The console reads that workspace-root `.env` rather than one inside `apps/web`; `next.config.ts`
loads it so the API, worker, and console share a single file. Real environment variables and an
`apps/web/.env.local` both still take precedence over it.

```powershell
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm dev:api
pnpm dev:web
```

Open `http://localhost:3000`. The API defaults to `http://localhost:3001`.

The deterministic identity gateway is intentionally restricted:

```env
DEPLOYMENT_ENV=test
CONSOLE_AUTH_MODE=test
```

It is for local automated tests only. Startup fails if test identity mode is selected for staging or production. Production-like deployments also fail when any required Auth0 or API setting is absent.

## Verification

```powershell
pnpm --filter @f4w/web lint
pnpm --filter @f4w/web typecheck
pnpm --filter @f4w/web test
pnpm --filter @f4w/web test:e2e
pnpm --filter @f4w/web build
```

Playwright builds the production application, starts a gated synthetic API, tests desktop/mobile navigation and redaction, and runs axe checks. PR CI does not depend on Auth0. The staging smoke workflow uses a protected GitHub environment and a short-lived pre-authenticated storage state.

## Troubleshooting

- Server refuses to start with `Missing required <deployment> console configuration`: the listed
  settings are absent from the workspace-root `.env`. This check runs for every deployment that
  uses Auth0, so the console fails at startup rather than per request.
- Redirect loop: verify `APP_BASE_URL`, callback URLs, logout URLs, and cookie HTTPS settings.
- API returns 401: verify API issuer is `https://<tenant>/`, the audience matches exactly, RBAC permission claims are enabled, and clocks are synchronized.
- API returns 403: the user is authenticated but their role lacks the required permission.
- Sensitive detail is redacted: assign `administrator`, `developer`, or `auditor`; do not grant `runs:read:sensitive` directly to other roles.
- Console shows API unavailable: check `API_BASE_URL`, `/v1/health/live`, network routing, and the request reference shown in the UI.
