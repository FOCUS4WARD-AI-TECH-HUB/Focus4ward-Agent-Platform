import { z } from "zod";

export const LogLevelSchema = z.enum(["debug", "info", "warn", "error", "fatal"]);
export type LogLevel = z.infer<typeof LogLevelSchema>;

export const LogEntrySchema = z.object({
  timestamp: z.coerce.date(),
  level: LogLevelSchema,
  service: z.string().min(1).max(255),
  component: z.string().min(1).max(255),
  message: z.string().min(1).max(2000),
  context: z.record(z.string(), z.unknown()).optional(),
  error: z.object({
    message: z.string(),
    stack: z.string().optional(),
    code: z.string().optional(),
  }).optional(),
  traceId: z.string().optional(),
  spanId: z.string().optional(),
});

export type LogEntry = z.infer<typeof LogEntrySchema>;

export class LoggerService {
  private serviceName: string;
  private logLevel: LogLevel;
  private logEntries: LogEntry[] = [];
  private maxLogEntries: number = 10000;

  constructor(serviceName: string, logLevel: LogLevel = "info") {
    this.serviceName = serviceName;
    this.logLevel = logLevel;
  }

  /**
   * Log a debug message
   */
  debug(component: string, message: string, context?: Record<string, unknown>): void {
    this.log("debug", component, message, context);
  }

  /**
   * Log an info message
   */
  info(component: string, message: string, context?: Record<string, unknown>): void {
    this.log("info", component, message, context);
  }

  /**
   * Log a warning message
   */
  warn(component: string, message: string, context?: Record<string, unknown>): void {
    this.log("warn", component, message, context);
  }

  /**
   * Log an error message
   */
  error(component: string, message: string, error?: Error, context?: Record<string, unknown>): void {
    this.log("error", component, message, context, error);
  }

  /**
   * Log a fatal error message
   */
  fatal(component: string, message: string, error?: Error, context?: Record<string, unknown>): void {
    this.log("fatal", component, message, context, error);
  }

  /**
   * Internal log method
   */
  private log(
    level: LogLevel,
    component: string,
    message: string,
    context?: Record<string, unknown>,
    error?: Error
  ): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      service: this.serviceName,
      component,
      message,
      context,
      error: error ? {
        message: error.message,
        stack: error.stack,
        code: (error as any).code,
      } : undefined,
    };

    this.logEntries.push(entry);

    // Trim log entries if exceeded
    if (this.logEntries.length > this.maxLogEntries) {
      this.logEntries = this.logEntries.slice(-this.maxLogEntries);
    }

    // Output to console
    this.outputToConsole(entry);
  }

  /**
   * Check if a log level should be logged
   */
  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ["debug", "info", "warn", "error", "fatal"];
    const currentLevelIndex = levels.indexOf(this.logLevel);
    const messageLevelIndex = levels.indexOf(level);
    return messageLevelIndex >= currentLevelIndex;
  }

  /**
   * Output log entry to console
   */
  private outputToConsole(entry: LogEntry): void {
    const timestamp = entry.timestamp.toISOString();
    const prefix = `[${timestamp}] [${entry.level.toUpperCase()}] [${entry.service}/${entry.component}]`;

    switch (entry.level) {
      case "debug":
        // console.debug(prefix, entry.message, entry.context || "");
        break;
      case "info":
        // console.info(prefix, entry.message, entry.context || "");
        break;
      case "warn":
        // console.warn(prefix, entry.message, entry.context || "");
        break;
      case "error":
      case "fatal":
        // console.error(prefix, entry.message, entry.error || "", entry.context || "");
        break;
    }
  }

  /**
   * Get log entries with optional filtering
   */
  getLogs(filters?: {
    level?: LogLevel;
    component?: string;
    since?: Date;
    limit?: number;
  }): LogEntry[] {
    let filtered = [...this.logEntries];

    if (filters?.level) {
      filtered = filtered.filter(entry => entry.level === filters.level);
    }

    if (filters?.component) {
      filtered = filtered.filter(entry => entry.component === filters.component);
    }

    if (filters?.since) {
      filtered = filtered.filter(entry => entry.timestamp >= filters.since!);
    }

    if (filters?.limit) {
      filtered = filtered.slice(-filters.limit);
    }

    return filtered;
  }

  /**
   * Clear all log entries
   */
  clearLogs(): void {
    this.logEntries = [];
  }

  /**
   * Set log level
   */
  setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  /**
   * Get log statistics
   */
  getStats(): {
    totalEntries: number;
    entriesByLevel: Record<LogLevel, number>;
    oldestEntry: Date | null;
    newestEntry: Date | null;
  } {
    const entriesByLevel: Record<LogLevel, number> = {
      debug: 0,
      info: 0,
      warn: 0,
      error: 0,
      fatal: 0,
    };

    for (const entry of this.logEntries) {
      entriesByLevel[entry.level]++;
    }

    return {
      totalEntries: this.logEntries.length,
      entriesByLevel,
      oldestEntry: this.logEntries.length > 0 ? (this.logEntries[0]?.timestamp ?? null) : null,
      newestEntry: this.logEntries.length > 0 ? (this.logEntries[this.logEntries.length - 1]?.timestamp ?? null) : null,
    };
  }

  /**
   * Create a child logger with a specific component
   */
  child(component: string): {
    debug: (message: string, context?: Record<string, unknown>) => void;
    info: (message: string, context?: Record<string, unknown>) => void;
    warn: (message: string, context?: Record<string, unknown>) => void;
    error: (message: string, error?: Error, context?: Record<string, unknown>) => void;
    fatal: (message: string, error?: Error, context?: Record<string, unknown>) => void;
  } {
    return {
      debug: (message: string, context?: Record<string, unknown>) => this.debug(component, message, context),
      info: (message: string, context?: Record<string, unknown>) => this.info(component, message, context),
      warn: (message: string, context?: Record<string, unknown>) => this.warn(component, message, context),
      error: (message: string, error?: Error, context?: Record<string, unknown>) => this.error(component, message, error, context),
      fatal: (message: string, error?: Error, context?: Record<string, unknown>) => this.fatal(component, message, error, context),
    };
  }
}
