# Technology baseline

Last reviewed: 2026-08-20

This repository follows a compatibility-first "latest stable" policy. A
version is adopted when it is stable, supported by its direct peers, and
passes the complete monorepo verification suite. Preview, canary, beta, and
release-candidate packages are not production baselines.

## Supported stack

| Layer             | Baseline | Policy                                                   |
| ----------------- | -------- | -------------------------------------------------------- |
| Node.js           | 24.19.0  | Active LTS; production and development must use Node 24  |
| pnpm              | 11.22.0  | Exact package-manager pin; one workspace lockfile        |
| TypeScript        | 6.0.3    | Newest stable version supported by lint and test tooling |
| Next.js           | 16.3.1   | Active LTS                                               |
| React / React DOM | 19.2.8   | Exact matching versions                                  |
| NestJS            | 11.2.1   | Latest stable major                                      |
| Prisma            | 7.9.1    | Latest stable ORM and client                             |
| PostgreSQL        | 18.4     | Exact local-development image tag                        |
| ESLint            | 9.39.5   | Latest mutually supported maintenance release            |
| Jest              | 30.4.2   | Latest stable test runner                                |
| Turborepo         | 2.10.11  | Latest stable task runner                                |
| Prettier          | 3.9.6    | Latest stable formatter                                  |
| Tailwind CSS      | 4.3.3    | Latest stable styling toolchain                          |

## Intentional deferrals

- Node.js 26 is still in the Current phase. Reconsider it after it reaches LTS
  and the framework, ORM, CI, and deployment paths have passed validation.
- TypeScript 7 is published, but `typescript-eslint@8.67.0` requires TypeScript
  below 6.1 and `ts-jest@29.4.12` requires TypeScript below 7. TypeScript 6.0.3
  is therefore the newest mutually supported stable release.
- ESLint 10 is published, but the import, React, and accessibility plugins
  consumed by `eslint-config-next@16.3.1` currently declare support only
  through ESLint 9. ESLint 9.39.5 is retained until those peers are updated.
- Prisma 7.9.1 pins `deepmerge-ts@7.1.5`, which is affected by
  GHSA-ggr8-5vv4-36mx. The workspace temporarily overrides it to 8.0.1. Remove
  the override once `@prisma/config` declares a patched version directly.

## Upgrade process

1. Dependabot checks npm and GitHub Actions weekly.
2. Patch and minor updates may be grouped, but still require CI.
3. Major updates require peer-range and migration-guide review.
4. Regenerate only the root `pnpm-lock.yaml`.
5. Run `pnpm install --frozen-lockfile --strict-peer-dependencies`,
   `pnpm audit`, `pnpm check`, and `pnpm test:e2e`.
6. Update this document's baseline and review date.

The pnpm workspace also delays newly published dependency versions for 24
hours. This reduces exposure to compromised releases while still keeping the
weekly update flow current.
