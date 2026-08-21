import { and, eq } from "drizzle-orm";
import { closeDatabase, db } from "./client";
import {
  agentDefinitions,
  agentVersions,
  triggerSubscriptions,
} from "./schema";

const agentId = "platform.synthetic-readiness";
const eventType = "synthetic.platform.readiness";
const source = "local-cli";

async function seed(): Promise<void> {
  await db
    .insert(agentDefinitions)
    .values({
      agentId,
      name: "Platform synthetic readiness",
      ownerName: "platform-engineering",
      escalationOwner: "platform-engineering",
      riskTier: "TIER_1_OBSERVE_DRAFT",
      active: true,
    })
    .onConflictDoUpdate({
      target: agentDefinitions.agentId,
      set: {
        name: "Platform synthetic readiness",
        ownerName: "platform-engineering",
        escalationOwner: "platform-engineering",
        riskTier: "TIER_1_OBSERVE_DRAFT",
        active: true,
      },
    });

  await db
    .insert(agentVersions)
    .values({
      agentId,
      version: 1,
      status: "ACTIVE",
      configHash:
        "46f080333170478205276faca368c13255a341c59fbe76e30617a67d157077f3",
      definition: {
        purpose: "Verify the governed runtime without external effects",
        allowedEffects: [],
      },
      releasedAt: new Date("2026-08-21T00:00:00.000Z"),
    })
    .onConflictDoNothing();

  const [version] = await db
    .select({ agentVersionId: agentVersions.agentVersionId })
    .from(agentVersions)
    .where(
      and(eq(agentVersions.agentId, agentId), eq(agentVersions.version, 1)),
    )
    .limit(1);

  if (!version) {
    throw new Error("Synthetic readiness agent version was not created");
  }

  await db
    .insert(triggerSubscriptions)
    .values({
      agentVersionId: version.agentVersionId,
      eventType,
      source,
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

  console.log(`Seeded ${agentId} v1 for ${eventType} events from ${source}.`);
}

void seed()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabase();
  });
