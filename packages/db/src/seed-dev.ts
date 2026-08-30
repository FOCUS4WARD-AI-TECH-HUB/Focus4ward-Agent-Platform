import { createHash } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { closeDatabase, db } from "./client";
import {
  agentDefinitions,
  agentVersions,
  triggerSubscriptions,
} from "./schema";

interface SeedAgent {
  agentId: string;
  name: string;
  ownerName: string;
  escalationOwner: string;
  riskTier:
    | "TIER_1_OBSERVE_DRAFT"
    | "TIER_2_INTERNAL_EFFECT"
    | "TIER_3_EXTERNAL_SENSITIVE"
    | "TIER_4_MONEY_CONTRACT_LEGAL";
  definition: Record<string, unknown>;
  releasedAt: Date;
  eventType: string;
  source: string;
}

const agents: SeedAgent[] = [
  {
    agentId: "platform.synthetic-readiness",
    name: "Platform synthetic readiness",
    ownerName: "platform-engineering",
    escalationOwner: "platform-engineering",
    riskTier: "TIER_1_OBSERVE_DRAFT",
    definition: {
      purpose: "Verify the governed runtime without external effects",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-21T00:00:00.000Z"),
    eventType: "synthetic.platform.readiness",
    source: "local-cli",
  },
  {
    // Agent ID must stay "a12-daily-brief" — apps/worker/src/main.ts routes
    // on this literal string. TIER_3 so every run is gated through the
    // policy engine's require_approval rule for that tier (see
    // packages/policy-engine/src/policy-definitions.ts), since a daily
    // brief is a real external send, not an observe/draft action.
    agentId: "a12-daily-brief",
    name: "Daily brief",
    ownerName: "platform-engineering",
    escalationOwner: "platform-engineering",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Generate and deliver a daily brief to the executive team",
      allowedEffects: ["send_brief"],
    },
    releasedAt: new Date("2026-08-21T00:00:00.000Z"),
    eventType: "schedule.daily_brief.due",
    source: "scheduler",
  },
];

async function seedAgent(agent: SeedAgent): Promise<void> {
  await db
    .insert(agentDefinitions)
    .values({
      agentId: agent.agentId,
      name: agent.name,
      ownerName: agent.ownerName,
      escalationOwner: agent.escalationOwner,
      riskTier: agent.riskTier,
      active: true,
    })
    .onConflictDoUpdate({
      target: agentDefinitions.agentId,
      set: {
        name: agent.name,
        ownerName: agent.ownerName,
        escalationOwner: agent.escalationOwner,
        riskTier: agent.riskTier,
        active: true,
      },
    });

  const configHash = createHash("sha256")
    .update(JSON.stringify(agent.definition))
    .digest("hex");

  await db
    .insert(agentVersions)
    .values({
      agentId: agent.agentId,
      version: 1,
      status: "ACTIVE",
      configHash,
      definition: agent.definition,
      releasedAt: agent.releasedAt,
    })
    .onConflictDoNothing();

  const [version] = await db
    .select({ agentVersionId: agentVersions.agentVersionId })
    .from(agentVersions)
    .where(
      and(
        eq(agentVersions.agentId, agent.agentId),
        eq(agentVersions.version, 1),
      ),
    )
    .limit(1);

  if (!version) {
    throw new Error(`${agent.agentId} v1 was not created`);
  }

  await db
    .insert(triggerSubscriptions)
    .values({
      agentVersionId: version.agentVersionId,
      eventType: agent.eventType,
      source: agent.source,
      active: true,
    })
    .onConflictDoUpdate({
      target: [
        triggerSubscriptions.agentVersionId,
        triggerSubscriptions.eventType,
        triggerSubscriptions.source,
      ],
      set: { active: true },
    });

  console.log(
    `Seeded ${agent.agentId} v1 for ${agent.eventType} events from ${agent.source}.`,
  );
}

async function seed(): Promise<void> {
  for (const agent of agents) {
    await seedAgent(agent);
  }
}

void seed()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabase();
  });
