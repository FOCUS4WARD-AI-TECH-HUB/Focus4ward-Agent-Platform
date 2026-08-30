import { AgentRiskTierSchema } from "@f4w/contracts";
import { agentDefinitions, type Database } from "@f4w/db";
import { and, desc, eq, type SQL } from "drizzle-orm";
import { z } from "zod";

const AgentDefinitionSchema = z.object({
  agentId: z.string().min(1).max(255),
  name: z.string().min(1).max(255),
  ownerName: z.string().min(1).max(255),
  escalationOwner: z.string().max(255).optional(),
  riskTier: AgentRiskTierSchema,
  active: z.boolean().default(false),
});

export type AgentDefinitionInput = z.infer<typeof AgentDefinitionSchema>;

export class AgentRegistryService {
  constructor(private readonly db: Database) {}

  /**
   * Register a new agent definition. A no-op when the agent ID already
   * exists — agent_definition has no natural "update" path here, only
   * setAgentActive and new agent_version rows.
   */
  async registerAgent(input: AgentDefinitionInput): Promise<void> {
    const validated = AgentDefinitionSchema.parse(input);

    await this.db
      .insert(agentDefinitions)
      .values({
        agentId: validated.agentId,
        name: validated.name,
        ownerName: validated.ownerName,
        escalationOwner: validated.escalationOwner,
        riskTier: validated.riskTier,
        active: validated.active,
      })
      .onConflictDoNothing();
  }

  async getAgent(agentId: string) {
    const [agent] = await this.db
      .select()
      .from(agentDefinitions)
      .where(eq(agentDefinitions.agentId, agentId))
      .limit(1);

    return agent;
  }

  async listAgents(filters?: { active?: boolean; ownerName?: string }) {
    const conditions: SQL[] = [];

    if (filters?.active !== undefined) {
      conditions.push(eq(agentDefinitions.active, filters.active));
    }

    if (filters?.ownerName) {
      conditions.push(eq(agentDefinitions.ownerName, filters.ownerName));
    }

    return this.db
      .select()
      .from(agentDefinitions)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(agentDefinitions.createdAt));
  }

  async setAgentActive(agentId: string, active: boolean): Promise<void> {
    await this.db
      .update(agentDefinitions)
      .set({ active })
      .where(eq(agentDefinitions.agentId, agentId));
  }

  /**
   * Delete an agent definition. agent_version references agent_definition
   * with ON DELETE RESTRICT, so this fails at the database if any versions
   * still exist for the agent — deactivate via setAgentActive instead in
   * that case.
   */
  async deleteAgent(agentId: string): Promise<void> {
    await this.db
      .delete(agentDefinitions)
      .where(eq(agentDefinitions.agentId, agentId));
  }
}
