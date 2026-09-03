import assert from "node:assert/strict";
import { test } from "node:test";
import type {
  AgentRegistryService,
  AgentVersionService,
} from "@f4w/agent-registry";
import { checkAgentRunnable } from "./agent-runner";

type Deps = {
  agentRegistry: AgentRegistryService;
  agentVersionService: AgentVersionService;
};

/**
 * Builds just enough of the two registry services for the gate. Only
 * getVersion/getAgent are reachable from checkAgentRunnable, so the rest of
 * each service is deliberately absent rather than stubbed.
 */
function deps(options: {
  version?: { agentId: string; version: number; status: string } | undefined;
  agent?: { active: boolean } | undefined;
}): Deps {
  return {
    agentVersionService: {
      getVersion: async () => options.version,
    } as unknown as AgentVersionService,
    agentRegistry: {
      getAgent: async () => options.agent,
    } as unknown as AgentRegistryService,
  };
}

test("allows a run whose version is ACTIVE and agent is active", async () => {
  const result = await checkAgentRunnable(
    "v1",
    deps({
      version: { agentId: "a12-daily-brief", version: 1, status: "ACTIVE" },
      agent: { active: true },
    }),
  );

  assert.equal(result.runnable, true);
});

test("blocks a run whose agent version was retired", async () => {
  const result = await checkAgentRunnable(
    "v1",
    deps({
      version: { agentId: "a12-daily-brief", version: 1, status: "RETIRED" },
      agent: { active: true },
    }),
  );

  assert.equal(result.runnable, false);
  assert.match(result.reason ?? "", /RETIRED/);
});

test("blocks a run whose agent version is still a draft", async () => {
  const result = await checkAgentRunnable(
    "v1",
    deps({
      version: { agentId: "a12-daily-brief", version: 2, status: "DRAFT" },
      agent: { active: true },
    }),
  );

  assert.equal(result.runnable, false);
  assert.match(result.reason ?? "", /DRAFT/);
});

test("blocks a run whose agent definition was deactivated", async () => {
  const result = await checkAgentRunnable(
    "v1",
    deps({
      version: { agentId: "a12-daily-brief", version: 1, status: "ACTIVE" },
      agent: { active: false },
    }),
  );

  assert.equal(result.runnable, false);
  assert.match(result.reason ?? "", /deactivated/);
});

test("blocks a run whose agent version no longer exists", async () => {
  const result = await checkAgentRunnable(
    "missing",
    deps({ version: undefined, agent: { active: true } }),
  );

  assert.equal(result.runnable, false);
  assert.match(result.reason ?? "", /does not exist/);
});

test("blocks a run whose agent is not registered at all", async () => {
  const result = await checkAgentRunnable(
    "v1",
    deps({
      version: { agentId: "ghost-agent", version: 1, status: "ACTIVE" },
      agent: undefined,
    }),
  );

  assert.equal(result.runnable, false);
  assert.match(result.reason ?? "", /not registered/);
});
