import { ConnectorResult } from "./connector.interface";

interface CacheEntry {
  result: ConnectorResult;
  cachedAt: number;
}

export class IdempotencyHandler {
  private idempotencyCache: Map<string, CacheEntry> = new Map();
  private cacheEnabled: boolean = true;
  private cacheTTL: number = 3600000; // 1 hour

  /**
   * Check if an action has already been executed
   */
  async checkIdempotency(
    connector: string,
    operation: string,
    idempotencyKey: string
  ): Promise<ConnectorResult | undefined> {
    if (!this.cacheEnabled) {
      return undefined;
    }

    const cacheKey = this.getCacheKey(connector, operation, idempotencyKey);
    const cached = this.idempotencyCache.get(cacheKey);

    if (cached && this.isCacheValid(cached)) {
      return cached.result;
    }

    return undefined;
  }

  /**
   * Store the result of an action for idempotency
   */
  async storeResult(
    connector: string,
    operation: string,
    idempotencyKey: string,
    result: ConnectorResult
  ): Promise<void> {
    if (!this.cacheEnabled) return;

    const cacheKey = this.getCacheKey(connector, operation, idempotencyKey);
    this.idempotencyCache.set(cacheKey, {
      result,
      cachedAt: Date.now(),
    });
  }

  /**
   * Clear idempotency cache for a specific action
   */
  clearIdempotency(
    connector: string,
    operation: string,
    idempotencyKey: string
  ): void {
    const cacheKey = this.getCacheKey(connector, operation, idempotencyKey);
    this.idempotencyCache.delete(cacheKey);
  }

  /**
   * Clear all idempotency cache
   */
  clearAllCache(): void {
    this.idempotencyCache.clear();
  }

  /**
   * Get cache key for an action
   */
  private getCacheKey(connector: string, operation: string, idempotencyKey: string): string {
    return `${connector}:${operation}:${idempotencyKey}`;
  }

  /**
   * Check if cache entry is still valid
   */
  private isCacheValid(cached: any): boolean {
    return Date.now() - cached.cachedAt < this.cacheTTL;
  }

  /**
   * Enable or disable caching
   */
  setCacheEnabled(enabled: boolean): void {
    this.cacheEnabled = enabled;
    if (!enabled) {
      this.clearAllCache();
    }
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): any {
    return {
      cacheEnabled: this.cacheEnabled,
      cacheSize: this.idempotencyCache.size,
      cacheTTL: this.cacheTTL,
    };
  }

  /**
   * Clean up expired cache entries
   */
  cleanupExpiredEntries(): number {
    const now = Date.now();
    let cleaned = 0;

    for (const [key, cached] of this.idempotencyCache.entries()) {
      if (now - cached.cachedAt >= this.cacheTTL) {
        this.idempotencyCache.delete(key);
        cleaned++;
      }
    }

    return cleaned;
  }
}
