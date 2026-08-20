# Git history cleanup

## Why this is required

Early commits tracked root and nested `node_modules`, application `dist`
directories, and generated Prisma output. Removing them in a later commit
keeps future changes clean, but every clone still downloads those objects from
history. The existing packed history is therefore much larger than the
authored source.

History rewriting is disruptive: all commit IDs change, open pull requests
must be recreated or rebased, and every contributor must make a fresh clone.
Schedule a short repository freeze and notify the whole team before starting.

## Maintainer procedure

1. Merge and verify the monorepo-cleanup commit on `main`.
2. Confirm no one has unpushed work, then temporarily protect the repository
   from pushes.
3. Create a mirror backup outside the working repository.
4. Use `git-filter-repo` on a fresh mirror to remove every historical
   `node_modules`, `.next`, `dist`, `coverage`, generated Prisma-client, and
   committed `.env` path.
5. Inspect the rewritten repository, run a fresh clone, then run
   `pnpm install --frozen-lockfile && pnpm check`.
6. Force-push the rewritten branches and tags with lease/coordination, restore
   branch protection, and tell every contributor to archive their old clone
   and clone again.
7. Rotate any credential that was ever stored in a committed `.env`, even if
   it appeared to be development-only.

Do not run a history rewrite from a developer's active checkout. Follow the
current `git-filter-repo` documentation and keep the mirror backup until the
team has successfully moved to fresh clones.
