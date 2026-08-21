// `server-only` has no resolvable export outside a React Server Components
// build. Server modules under test are imported directly by Vitest, so the
// import is stubbed out here.
export {};
