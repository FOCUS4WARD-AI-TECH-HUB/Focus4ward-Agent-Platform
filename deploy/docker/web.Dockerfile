FROM node:24.19.0-bookworm-slim AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable && corepack prepare pnpm@11.22.0 --activate
WORKDIR /workspace

FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/contracts/package.json packages/contracts/package.json
RUN --mount=type=cache,id=focus4ward-pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --strict-peer-dependencies --fetch-timeout 300000 --filter @f4w/web...

FROM dependencies AS build
COPY apps/web apps/web
COPY packages/contracts packages/contracts
RUN export DEPLOYMENT_ENV=ci \
    CONSOLE_AUTH_MODE=test \
    API_BASE_URL=http://127.0.0.1:4310 \
    INTERNAL_API_TOKEN=container-build-only && \
    pnpm --filter @f4w/contracts build && \
    pnpm --filter @f4w/web build

FROM node:24.19.0-bookworm-slim AS runtime
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /workspace/apps/web/.next/standalone ./
COPY --from=dependencies --chown=node:node /workspace/node_modules/.pnpm/@swc+helpers@0.5.23/node_modules/@swc/helpers ./node_modules/.pnpm/@swc+helpers@0.5.23/node_modules/@swc/helpers
COPY --from=build --chown=node:node /workspace/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /workspace/apps/web/public ./apps/web/public
COPY --chown=node:node deploy/docker/start-web.mjs ./start-web.mjs
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"]
CMD ["node", "start-web.mjs"]
