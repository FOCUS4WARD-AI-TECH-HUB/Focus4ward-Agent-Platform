import { createHash } from "node:crypto";
import { AgentVersionStatusSchema } from "@f4w/contracts";
import { agentDefinitions, agentVersions, type Database } from "@f4w/db";
import { and, desc, eq, sql, type SQL } from "drizzle-orm";
import { z } from "zod";

const AgentVersionInputSchema = z.object({
  agentId: z.string().min(1).max(255),
  version: z.number().int().positive().optional(),
  status: AgentVersionStatusSchema.default("DRAFT"),
  definition: z.record(z.string(), z.unknown()),
});

export type AgentVersionInput = z.infer<typeof AgentVersionInputSchema>;

function hashDefinition(definition: Record<string, unknown>): string {
  return createHash("sha256")
    .update(JSON.stringify(definition, Object.keys(definition).sort()))
    .digest("hex");
}

export class AgentVersionNotFoundError extends Error {
  constructor(agentVersionId: string) {
    super(`Agent version ${agentVersionId} does not exist`);
    this.name = "AgentVersionNotFoundError";
  }
}

export class AgentVersionService {
  constructor(private readonly db: Database) {}

  /**
   * Create a new agent version. When `version` is omitted, the next
   * sequential version number for the agent is used.
   */
  async createVersion(input: AgentVersionInput): Promise<string> {
    const validated = AgentVersionInputSchema.parse(input);
    const configHash = hashDefinition(validated.definition);

    let version = validated.version;
    if (!version) {
      const [latest] = await this.db
        .select({ version: agentVersions.version })
        .from(agentVersions)
        .where(eq(agentVersions.agentId, validated.agentId))
        .orderBy(desc(agentVersions.version))
        .limit(1);

      version = (latest?.version ?? 0) + 1;
    }

    const [versionRecord] = await this.db
      .insert(agentVersions)
      .values({
        agentId: validated.agentId,
        version,
        status: validated.status,
        definition: validated.definition,
        configHash,
      })
      .returning();

    if (!versionRecord) {
      throw new Error("Insert into agent_version did not return a row");
    }

    return versionRecord.agentVersionId;
  }

  async getVersion(agentVersionId: string) {
    const [row] = await this.db
      .select({
        agentVersionId: agentVersions.agentVersionId,
        agentId: agentVersions.agentId,
        version: agentVersions.version,
        status: agentVersions.status,
        configHash: agentVersions.configHash,
        definition: agentVersions.definition,
        releasedAt: agentVersions.releasedAt,
        createdAt: agentVersions.createdAt,
        agentName: agentDefinitions.name,
      })
      .from(agentVersions)
      .innerJoin(
        agentDefinitions,
        eq(agentVersions.agentId, agentDefinitions.agentId),
      )
      .where(eq(agentVersions.agentVersionId, agentVersionId))
      .limit(1);

    return row;
  }

  async getActiveVersion(agentId: string) {
    const [version] = await this.db
      .select()
      .from(agentVersions)
      .where(
        and(
          eq(agentVersions.agentId, agentId),
          eq(agentVersions.status, "ACTIVE"),
        ),
      )
      .orderBy(desc(agentVersions.version))
      .limit(1);

    return version;
  }

  async listVersions(agentId: string, filters?: { status?: "DRAFT" | "ACTIVE" | "RETIRED" }) {
    const conditions: SQL[] = [eq(agentVersions.agentId, agentId)];

    if (filters?.status) {
      conditions.push(eq(agentVersions.status, filters.status));
    }

    return this.db
      .select()
      .from(agentVersions)
      .where(and(...conditions))
      .orderBy(desc(agentVersions.version));
  }

  /**
   * Activate a specific version and retire every other version of the same
   * agent. Not run in a transaction: a failure between the two updates
   * leaves more than one ACTIVE version, which callers should treat as a
   * signal to retry rather than a silent inconsistency.
   */
  async activateVersion(agentVersionId: string): Promise<void> {
    const version = await this.getVersion(agentVersionId);
    if (!version) {
      throw new AgentVersionNotFoundError(agentVersionId);
    }

    await this.db
      .update(agentVersions)
      .set({ status: "RETIRED" })
      .where(
        and(
          eq(agentVersions.agentId, version.agentId),
          eq(agentVersions.status, "ACTIVE"),
          sql`${agentVersions.agentVersionId} != ${agentVersionId}`,
        ),
      );

    await this.db
      .update(agentVersions)
      .set({
        status: "ACTIVE",
        releasedAt: new Date(),
      })
      .where(eq(agentVersions.agentVersionId, agentVersionId));
  }

  async setVersionStatus(
    agentVersionId: string,
    status: "DRAFT" | "ACTIVE" | "RETIRED",
  ): Promise<void> {
    await this.db
      .update(agentVersions)
      .set({ status })
      .where(eq(agentVersions.agentVersionId, agentVersionId));
  }

  /**
   * Delete a version. trigger_subscription references agent_version with
   * ON DELETE RESTRICT, so this fails at the database while subscriptions
   * still point at this version.
   */
  async deleteVersion(agentVersionId: string): Promise<void> {
    await this.db
      .delete(agentVersions)
      .where(eq(agentVersions.agentVersionId, agentVersionId));
  }
}
