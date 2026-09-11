import { z } from "zod";

export const ConnectorActionSchema = z.object({
  connector: z.string().min(1).max(255),
  operation: z.string().min(1).max(255),
  target: z.string().min(1).max(255),
  parameters: z.record(z.string(), z.unknown()),
  idempotencyKey: z.string().min(1).max(255),
});

export type ConnectorAction = z.infer<typeof ConnectorActionSchema>;

export const ConnectorResultSchema = z.object({
  success: z.boolean(),
  data: z.record(z.string(), z.unknown()).optional(),
  error: z.string().optional(),
  errorDetails: z.record(z.string(), z.unknown()).optional(),
  providerResponse: z.record(z.string(), z.unknown()).optional(),
  executionTime: z.number().int().nonnegative(),
});

export type ConnectorResult = z.infer<typeof ConnectorResultSchema>;

export const ConnectorConfigSchema = z.object({
  connectorId: z.string().min(1).max(255),
  provider: z.string().min(1).max(255),
  environment: z.string().min(1).max(255),
  config: z.record(z.string(), z.unknown()),
  credentials: z.record(z.string(), z.unknown()),
  rateLimits: z.object({
    requestsPerMinute: z.number().int().positive().optional(),
    requestsPerDay: z.number().int().positive().optional(),
  }).optional(),
});

export type ConnectorConfig = z.infer<typeof ConnectorConfigSchema>;

export interface Connector {
  /**
   * Get the connector name
   */
  getName(): string;

  /**
   * Get the provider name
   */
  getProvider(): string;

  /**
   * Validate configuration
   */
  validateConfig(config: unknown): { valid: boolean; errors: string[] };

  /**
   * Test connection
   */
  testConnection(config: ConnectorConfig): Promise<{ success: boolean; message: string }>;

  /**
   * Execute a connector action
   */
  executeAction(action: ConnectorAction, config: ConnectorConfig): Promise<ConnectorResult>;

  /**
   * Get supported operations
   */
  getSupportedOperations(): string[];

  /**
   * Get action schema for an operation
   */
  getActionSchema(operation: string): object;

  /**
   * Handle idempotency
   */
  isIdempotent(): boolean;

  /**
   * Get retry policy
   */
  getRetryPolicy(): { maxAttempts: number; backoffMs: number };
}
