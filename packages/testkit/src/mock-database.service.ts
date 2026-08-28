import { z } from "zod";

declare const crypto: {
  randomUUID: () => string;
  randomBytes: (size: number) => { toString(encoding: string): string };
};

export class MockDatabaseService {
  private tables: Map<string, Map<string, any>> = new Map();
  private queryHistory: Array<{ query: string; params: any[]; timestamp: Date }> = [];

  /**
   * Initialize a table
   */
  initTable(tableName: string, idField: string = "id"): void {
    this.tables.set(tableName, new Map());
  }

  /**
   * Insert a record into a table
   */
  insert(tableName: string, record: any): any {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    const id = record.id || crypto.randomUUID();
    const newRecord = { ...record, id };
    table.set(id, newRecord);
    return newRecord;
  }

  /**
   * Get a record by ID
   */
  get(tableName: string, id: string): any | undefined {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    return table.get(id);
  }

  /**
   * Query records with optional filter
   */
  query(tableName: string, filter?: (record: any) => boolean): any[] {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    const records = Array.from(table.values());
    return filter ? records.filter(filter) : records;
  }

  /**
   * Update a record
   */
  update(tableName: string, id: string, updates: Partial<any>): any | undefined {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    const record = table.get(id);
    if (record) {
      const updated = { ...record, ...updates };
      table.set(id, updated);
      return updated;
    }

    return undefined;
  }

  /**
   * Delete a record
   */
  delete(tableName: string, id: string): boolean {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    return table.delete(id);
  }

  /**
   * Get all records from a table
   */
  getAll(tableName: string): any[] {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    return Array.from(table.values());
  }

  /**
   * Clear a table
   */
  clearTable(tableName: string): void {
    const table = this.tables.get(tableName);
    if (table) {
      table.clear();
    }
  }

  /**
   * Clear all tables
   */
  clearAllTables(): void {
    for (const table of this.tables.values()) {
      table.clear();
    }
  }

  /**
   * Record a query for testing
   */
  recordQuery(query: string, params: any[]): void {
    this.queryHistory.push({
      query,
      params,
      timestamp: new Date(),
    });
  }

  /**
   * Get query history
   */
  getQueryHistory(): Array<{ query: string; params: any[]; timestamp: Date }> {
    return [...this.queryHistory];
  }

  /**
   * Clear query history
   */
  clearQueryHistory(): void {
    this.queryHistory = [];
  }

  /**
   * Assert that a query was called
   */
  assertQueryCalled(query: string, params?: any[]): boolean {
    return this.queryHistory.some(h => 
      h.query === query && 
      (!params || JSON.stringify(h.params) === JSON.stringify(params))
    );
  }

  /**
   * Get table statistics
   */
  getTableStats(tableName: string): { recordCount: number } {
    const table = this.tables.get(tableName);
    if (!table) {
      throw new Error(`Table ${tableName} not initialized`);
    }

    return {
      recordCount: table.size,
    };
  }

  /**
   * Reset the mock database
   */
  reset(): void {
    this.tables.clear();
    this.queryHistory = [];
  }
}
