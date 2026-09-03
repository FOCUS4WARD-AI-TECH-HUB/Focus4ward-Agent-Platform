import { Connector, ConnectorConfig } from "./connector.interface";
import { z } from "zod";

export class ConnectorRegistry {
  private connectors: Map<string, Connector> = new Map();
  private configs: Map<string, ConnectorConfig> = new Map();

  /**
   * Register a connector
   */
  registerConnector(connector: Connector): void {
    this.connectors.set(connector.getName(), connector);
  }

  /**
   * Unregister a connector
   */
  unregisterConnector(connectorName: string): void {
    this.connectors.delete(connectorName);
    this.configs.delete(connectorName);
  }

  /**
   * Get a connector by name
   */
  getConnector(connectorName: string): Connector | undefined {
    return this.connectors.get(connectorName);
  }

  /**
   * Get all registered connectors
   */
  getAllConnectors(): Connector[] {
    return Array.from(this.connectors.values());
  }

  /**
   * Configure a connector
   */
  configureConnector(connectorName: string, config: ConnectorConfig): void {
    const connector = this.connectors.get(connectorName);
    if (!connector) {
      throw new Error(`Connector ${connectorName} not registered`);
    }

    const validation = connector.validateConfig(config);
    if (!validation.valid) {
      throw new Error(`Invalid configuration: ${validation.errors.join(", ")}`);
    }

    this.configs.set(connectorName, config);
  }

  /**
   * Get connector configuration
   */
  getConnectorConfig(connectorName: string): ConnectorConfig | undefined {
    return this.configs.get(connectorName);
  }

  /**
   * Test a connector connection
   */
  async testConnection(connectorName: string): Promise<{ success: boolean; message: string }> {
    const connector = this.connectors.get(connectorName);
    const config = this.configs.get(connectorName);

    if (!connector) {
      return { success: false, message: `Connector ${connectorName} not registered` };
    }

    if (!config) {
      return { success: false, message: `Connector ${connectorName} not configured` };
    }

    return await connector.testConnection(config);
  }

  /**
   * Execute an action through a connector
   */
  async executeAction(connectorName: string, action: any): Promise<any> {
    const connector = this.connectors.get(connectorName);
    const config = this.configs.get(connectorName);

    if (!connector) {
      throw new Error(`Connector ${connectorName} not registered`);
    }

    if (!config) {
      throw new Error(`Connector ${connectorName} not configured`);
    }

    return await connector.executeAction(action, config);
  }

  /**
   * Get connectors by provider
   */
  getConnectorsByProvider(provider: string): Connector[] {
    return Array.from(this.connectors.values()).filter(
      connector => connector.getProvider() === provider
    );
  }

  /**
   * Get all supported operations across all connectors
   */
  getAllSupportedOperations(): Record<string, string[]> {
    const operations: Record<string, string[]> = {};

    for (const [name, connector] of this.connectors.entries()) {
      operations[name] = connector.getSupportedOperations();
    }

    return operations;
  }

  /**
   * Validate a connector before registration
   */
  validateConnector(connector: unknown): { valid: boolean; errors: string[] } {
    if (!connector || typeof connector !== "object") {
      return { valid: false, errors: ["Connector must be an object"] };
    }

    const errors: string[] = [];
    const conn = connector as Connector;

    if (typeof conn.getName !== "function") {
      errors.push("Connector must implement getName method");
    }

    if (typeof conn.getProvider !== "function") {
      errors.push("Connector must implement getProvider method");
    }

    if (typeof conn.validateConfig !== "function") {
      errors.push("Connector must implement validateConfig method");
    }

    if (typeof conn.testConnection !== "function") {
      errors.push("Connector must implement testConnection method");
    }

    if (typeof conn.executeAction !== "function") {
      errors.push("Connector must implement executeAction method");
    }

    if (typeof conn.getSupportedOperations !== "function") {
      errors.push("Connector must implement getSupportedOperations method");
    }

    if (typeof conn.getActionSchema !== "function") {
      errors.push("Connector must implement getActionSchema method");
    }

    if (typeof conn.isIdempotent !== "function") {
      errors.push("Connector must implement isIdempotent method");
    }

    if (typeof conn.getRetryPolicy !== "function") {
      errors.push("Connector must implement getRetryPolicy method");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
