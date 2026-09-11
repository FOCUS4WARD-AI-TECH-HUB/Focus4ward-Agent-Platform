import { z } from "zod";

declare const crypto: {
  randomUUID: () => string;
  randomBytes: (size: number) => { toString(encoding: string): string };
};

export const TestEventSchema = z.object({
  event_id: z.string().min(1).max(255),
  event_type: z.string().min(1).max(255),
  occurred_at: z.coerce.date(),
  received_at: z.coerce.date(),
  source: z.string().min(1).max(255),
  source_account: z.string().min(1).max(255),
  source_object_id: z.string().min(1).max(255),
  dedupe_key: z.string().min(1).max(255),
  schema_version: z.string().min(1).max(50),
  payload_ref: z.string().min(1).max(255),
  payload_sha256: z.string().length(64),
  sensitivity: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]),
  signature_verified: z.boolean(),
  trace_id: z.string().length(32),
});

export type TestEvent = z.infer<typeof TestEventSchema>;

export class TestEventGenerator {
  /**
   * Generate a test canonical event
   */
  generateEvent(overrides?: Partial<TestEvent>): TestEvent {
    const event: TestEvent = {
      event_id: `evt_test_${crypto.randomUUID()}`,
      event_type: "test.event",
      occurred_at: new Date(),
      received_at: new Date(),
      source: "test-generator",
      source_account: "test-account",
      source_object_id: crypto.randomUUID(),
      dedupe_key: `test:${crypto.randomUUID()}`,
      schema_version: "1.0",
      payload_ref: `memory://${crypto.randomUUID()}`,
      payload_sha256: crypto.randomBytes(32).toString("hex"),
      sensitivity: "INTERNAL",
      signature_verified: true,
      trace_id: crypto.randomBytes(16).toString("hex"),
      ...overrides,
    };

    return TestEventSchema.parse(event);
  }

  /**
   * Generate multiple test events
   */
  generateEvents(count: number, overrides?: Partial<TestEvent>): TestEvent[] {
    const events: TestEvent[] = [];
    for (let i = 0; i < count; i++) {
      events.push(this.generateEvent(overrides));
    }
    return events;
  }

  /**
   * Generate a test event with specific event type
   */
  generateEventForType(eventType: string, overrides?: Partial<TestEvent>): TestEvent {
    return this.generateEvent({
      event_type: eventType,
      ...overrides,
    });
  }

  /**
   * Generate a test event with specific sensitivity
   */
  generateEventWithSensitivity(
    sensitivity: "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "RESTRICTED",
    overrides?: Partial<TestEvent>
  ): TestEvent {
    return this.generateEvent({
      sensitivity,
      ...overrides,
    });
  }

  /**
   * Generate a test event with specific source
   */
  generateEventFromSource(source: string, overrides?: Partial<TestEvent>): TestEvent {
    return this.generateEvent({
      source,
      ...overrides,
    });
  }

  /**
   * Generate a sequence of events with time progression
   */
  generateEventSequence(
    count: number,
    intervalMs: number = 1000,
    overrides?: Partial<TestEvent>
  ): TestEvent[] {
    const events: TestEvent[] = [];
    const startTime = new Date();

    for (let i = 0; i < count; i++) {
      const timestamp = new Date(startTime.getTime() + i * intervalMs);
      events.push(this.generateEvent({
        occurred_at: timestamp,
        received_at: timestamp,
        ...overrides,
      }));
    }

    return events;
  }

  /**
   * Generate events for testing policy enforcement
   */
  generatePolicyTestEvents(): {
    tier1Event: TestEvent;
    tier2Event: TestEvent;
    tier3Event: TestEvent;
    tier4Event: TestEvent;
  } {
    return {
      tier1Event: this.generateEvent({
        event_type: "synthetic.platform.readiness",
        sensitivity: "PUBLIC",
      }),
      tier2Event: this.generateEvent({
        event_type: "internal.system.operation",
        sensitivity: "INTERNAL",
      }),
      tier3Event: this.generateEvent({
        event_type: "external.api.call",
        sensitivity: "CONFIDENTIAL",
      }),
      tier4Event: this.generateEvent({
        event_type: "financial.transaction",
        sensitivity: "RESTRICTED",
      }),
    };
  }

  /**
   * Generate events for testing approval workflows
   */
  generateApprovalTestEvents(): {
    requiresApproval: TestEvent;
    requiresEscalation: TestEvent;
    autoApproved: TestEvent;
  } {
    return {
      requiresApproval: this.generateEvent({
        event_type: "external.action",
        sensitivity: "CONFIDENTIAL",
      }),
      requiresEscalation: this.generateEvent({
        event_type: "financial.action",
        sensitivity: "RESTRICTED",
      }),
      autoApproved: this.generateEvent({
        event_type: "internal.action",
        sensitivity: "INTERNAL",
      }),
    };
  }

  /**
   * Validate a test event
   */
  validateEvent(event: unknown): { valid: boolean; errors: string[] } {
    try {
      TestEventSchema.parse(event);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }

  /**
   * Export events as JSON
   */
  exportEventsAsJSON(events: TestEvent[]): string {
    return JSON.stringify(events, null, 2);
  }

  /**
   * Import events from JSON
   */
  importEventsFromJSON(json: string): TestEvent[] {
    const data = JSON.parse(json);
    if (Array.isArray(data)) {
      return data.map(event => TestEventSchema.parse(event));
    }
    return [TestEventSchema.parse(data)];
  }
}
