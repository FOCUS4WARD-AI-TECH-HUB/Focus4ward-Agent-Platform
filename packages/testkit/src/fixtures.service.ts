import { z } from "zod";

declare const crypto: {
  randomUUID: () => string;
  randomBytes: (size: number) => { toString(encoding: string): string };
};

export const FixtureSchema = z.object({
  fixtureId: z.string().uuid(),
  name: z.string().min(1).max(255),
  category: z.string().min(1).max(255),
  data: z.record(z.string(), z.unknown()),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.coerce.date(),
});

export type Fixture = z.infer<typeof FixtureSchema>;

export class FixturesService {
  private fixtures: Map<string, Fixture> = new Map();

  /**
   * Register a fixture
   */
  registerFixture(input: {
    name: string;
    category: string;
    data: Record<string, unknown>;
    metadata?: Record<string, unknown>;
  }): string {
    const fixture: Fixture = {
      fixtureId: crypto.randomUUID(),
      name: input.name,
      category: input.category,
      data: input.data,
      metadata: input.metadata,
      createdAt: new Date(),
    };

    this.fixtures.set(fixture.fixtureId, fixture);
    return fixture.fixtureId;
  }

  /**
   * Get a fixture by ID
   */
  getFixture(fixtureId: string): Fixture | undefined {
    return this.fixtures.get(fixtureId);
  }

  /**
   * Get fixtures by category
   */
  getFixturesByCategory(category: string): Fixture[] {
    return Array.from(this.fixtures.values()).filter(
      fixture => fixture.category === category
    );
  }

  /**
   * Get all fixtures
   */
  getAllFixtures(): Fixture[] {
    return Array.from(this.fixtures.values());
  }

  /**
   * Update a fixture
   */
  updateFixture(fixtureId: string, updates: Partial<Fixture>): void {
    const fixture = this.fixtures.get(fixtureId);
    if (fixture) {
      const updated = { ...fixture, ...updates };
      this.fixtures.set(fixtureId, updated);
    }
  }

  /**
   * Delete a fixture
   */
  deleteFixture(fixtureId: string): void {
    this.fixtures.delete(fixtureId);
  }

  /**
   * Search fixtures by name
   */
  searchFixtures(searchTerm: string): Fixture[] {
    const term = searchTerm.toLowerCase();
    return Array.from(this.fixtures.values()).filter(
      fixture => fixture.name.toLowerCase().includes(term)
    );
  }

  /**
   * Clear all fixtures
   */
  clearFixtures(): void {
    this.fixtures.clear();
  }

  /**
   * Get fixture statistics
   */
  getStats(): {
    totalFixtures: number;
    fixturesByCategory: Record<string, number>;
  } {
    const fixturesByCategory: Record<string, number> = {};

    for (const fixture of this.fixtures.values()) {
      fixturesByCategory[fixture.category] = (fixturesByCategory[fixture.category] || 0) + 1;
    }

    return {
      totalFixtures: this.fixtures.size,
      fixturesByCategory,
    };
  }

  /**
   * Create built-in fixtures
   */
  createBuiltInFixtures(): void {
    // Sample agent definition fixture
    this.registerFixture({
      name: "sample-agent-definition",
      category: "agent",
      data: {
        agentId: "test-agent-001",
        name: "Test Agent",
        ownerName: "Test Owner",
        riskTier: "TIER_1_OBSERVE_DRAFT",
        active: true,
      },
    });

    // Sample event fixture
    this.registerFixture({
      name: "sample-canonical-event",
      category: "event",
      data: {
        event_id: "evt_test_001",
        event_type: "test.event",
        occurred_at: new Date().toISOString(),
        received_at: new Date().toISOString(),
        source: "test",
        source_account: "test",
        source_object_id: "test-001",
        dedupe_key: "test:001",
        schema_version: "1.0",
        payload_ref: "memory://test-001",
        payload_sha256: "a".repeat(64),
        sensitivity: "INTERNAL",
        signature_verified: true,
        trace_id: crypto.randomBytes(16).toString("hex"),
      },
    });

    // Sample workflow run fixture
    this.registerFixture({
      name: "sample-workflow-run",
      category: "workflow",
      data: {
        runId: crypto.randomUUID(),
        agentId: "test-agent-001",
        status: "COMPLETED",
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      },
    });
  }
}
