import { ConnectorConfig } from "./connector.interface";
import { z } from "zod";

const ConnectionPoolConfigSchema = z.object({
  maxConnections: z.number().int().positive().default(10),
  minConnections: z.number().int().positive().default(1),
  idleTimeoutMs: z.number().int().positive().default(30000),
  connectionTimeoutMs: z.number().int().positive().default(5000),
});

export type ConnectionPoolConfig = z.infer<typeof ConnectionPoolConfigSchema>;

export class ConnectionManager {
  private connectionPools: Map<string, any[]> = new Map();
  private poolConfigs: Map<string, ConnectionPoolConfig> = new Map();
  private connectionHealth: Map<string, boolean> = new Map();

  /**
   * Initialize a connection pool for a connector
   */
  initializePool(connectorName: string, config: ConnectionPoolConfig): void {
    const validated = ConnectionPoolConfigSchema.parse(config);
    this.poolConfigs.set(connectorName, validated);
    this.connectionPools.set(connectorName, []);
    this.connectionHealth.set(connectorName, true);
  }

  /**
   * Get a connection from the pool
   */
  async getConnection(connectorName: string): Promise<any> {
    const pool = this.connectionPools.get(connectorName);
    if (!pool) {
      throw new Error(`No connection pool for ${connectorName}`);
    }

    if (pool.length > 0) {
      return pool.pop();
    }

    // Create new connection
    return this.createConnection(connectorName);
  }

  /**
   * Return a connection to the pool
   */
  returnConnection(connectorName: string, connection: any): void {
    const pool = this.connectionPools.get(connectorName);
    if (!pool) {
      return;
    }

    const maxSize = this.poolConfigs.get(connectorName)?.maxConnections || 10;
    
    if (pool.length < maxSize) {
      pool.push(connection);
    } else {
      // Close excess connections
      this.closeConnection(connectorName, connection);
    }
  }

  /**
   * Close a connection
   */
  private closeConnection(connectorName: string, connection: any): void {
    // Implementation depends on connection type
    // console.log(`Closing connection for ${connectorName}`);
  }

  /**
   * Create a new connection
   */
  private async createConnection(connectorName: string): Promise<any> {
    // This would be implemented by specific connector types
    // console.log(`Creating new connection for ${connectorName}`);
    return {};
  }

  /**
   * Test connection health
   */
  async testConnectionHealth(connectorName: string): Promise<boolean> {
    const isHealthy = this.connectionHealth.get(connectorName) ?? false;
    return isHealthy;
  }

  /**
   * Mark connection as unhealthy
   */
  markConnectionUnhealthy(connectorName: string): void {
    this.connectionHealth.set(connectorName, false);
  }

  /**
   * Mark connection as healthy
   */
  markConnectionHealthy(connectorName: string): void {
    this.connectionHealth.set(connectorName, true);
  }

  /**
   * Get pool statistics
   */
  getPoolStats(connectorName: string): {
    totalConnections: number;
    activeConnections: number;
    healthy: boolean;
  } {
    const pool = this.connectionPools.get(connectorName) || [];
    const config = this.poolConfigs.get(connectorName);

    return {
      totalConnections: pool.length,
      activeConnections: 0, // Would track active connections
      healthy: this.connectionHealth.get(connectorName) ?? false,
    };
  }

  /**
   * Close all connections for a connector
   */
  closePool(connectorName: string): void {
    const pool = this.connectionPools.get(connectorName);
    if (pool) {
      for (const connection of pool) {
        this.closeConnection(connectorName, connection);
      }
      pool.length = 0;
    }
    this.connectionPools.delete(connectorName);
    this.connectionHealth.delete(connectorName);
  }

  /**
   * Close all connection pools
   */
  closeAllPools(): void {
    for (const connectorName of this.connectionPools.keys()) {
      this.closePool(connectorName);
    }
  }
}
