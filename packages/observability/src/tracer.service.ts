import { z } from "zod";

export const SpanSchema = z.object({
  traceId: z.string().length(32),
  spanId: z.string().length(16),
  parentSpanId: z.string().length(16).optional(),
  operationName: z.string().min(1).max(255),
  startTime: z.coerce.date(),
  endTime: z.coerce.date().optional(),
  durationMs: z.number().int().nonnegative().optional(),
  tags: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
  logs: z.array(z.object({
    timestamp: z.coerce.date(),
    level: z.string(),
    message: z.string(),
    fields: z.record(z.string(), z.unknown()).optional(),
  })).optional(),
  status: z.enum(["ok", "error"]).default("ok"),
  errorMessage: z.string().optional(),
});

export type Span = z.infer<typeof SpanSchema>;

export class TracerService {
  private serviceName: string;
  private activeSpans: Map<string, Span> = new Map();
  private completedSpans: Span[] = [];
  private maxCompletedSpans: number = 10000;

  constructor(serviceName: string) {
    this.serviceName = serviceName;
  }

  /**
   * Start a new span
   */
  startSpan(operationName: string, parentSpanId?: string): Span {
    const traceId = this.generateTraceId(parentSpanId);
    const spanId = this.generateSpanId();

    const span: Span = {
      traceId,
      spanId,
      parentSpanId,
      operationName,
      startTime: new Date(),
      tags: {
        "service.name": this.serviceName,
      },
      status: "ok",
    };

    this.activeSpans.set(spanId, span);
    return span;
  }

  /**
   * Finish a span
   */
  finishSpan(spanId: string, status: "ok" | "error" = "ok", errorMessage?: string): Span | undefined {
    const span = this.activeSpans.get(spanId);
    if (!span) {
      return undefined;
    }

    span.endTime = new Date();
    span.durationMs = span.endTime.getTime() - span.startTime.getTime();
    span.status = status;
    span.errorMessage = errorMessage;

    this.activeSpans.delete(spanId);
    this.completedSpans.push(span);

    // Trim completed spans if exceeded
    if (this.completedSpans.length > this.maxCompletedSpans) {
      this.completedSpans = this.completedSpans.slice(-this.maxCompletedSpans);
    }

    return span;
  }

  /**
   * Add a tag to a span
   */
  addTag(spanId: string, key: string, value: string | number | boolean): void {
    const span = this.activeSpans.get(spanId);
    if (span) {
      if (!span.tags) {
        span.tags = {};
      }
      span.tags[key] = value;
    }
  }

  /**
   * Add multiple tags to a span
   */
  addTags(spanId: string, tags: Record<string, string | number | boolean>): void {
    const span = this.activeSpans.get(spanId);
    if (span) {
      if (!span.tags) {
        span.tags = {};
      }
      Object.assign(span.tags, tags);
    }
  }

  /**
   * Add a log entry to a span
   */
  addLog(spanId: string, level: string, message: string, fields?: Record<string, unknown>): void {
    const span = this.activeSpans.get(spanId);
    if (span) {
      if (!span.logs) {
        span.logs = [];
      }
      span.logs.push({
        timestamp: new Date(),
        level,
        message,
        fields,
      });
    }
  }

  /**
   * Get a span by ID
   */
  getSpan(spanId: string): Span | undefined {
    return this.activeSpans.get(spanId);
  }

  /**
   * Get all spans for a trace
   */
  getTrace(traceId: string): Span[] {
    const active = Array.from(this.activeSpans.values()).filter(span => span.traceId === traceId);
    const completed = this.completedSpans.filter(span => span.traceId === traceId);
    return [...active, ...completed];
  }

  /**
   * Get completed spans with optional filtering
   */
  getCompletedSpans(filters?: {
    operationName?: string;
    status?: "ok" | "error";
    since?: Date;
    limit?: number;
  }): Span[] {
    let filtered = [...this.completedSpans];

    if (filters?.operationName) {
      filtered = filtered.filter(span => span.operationName === filters.operationName);
    }

    if (filters?.status) {
      filtered = filtered.filter(span => span.status === filters.status);
    }

    if (filters?.since) {
      filtered = filtered.filter(span => span.startTime >= filters.since!);
    }

    if (filters?.limit) {
      filtered = filtered.slice(-filters.limit);
    }

    return filtered;
  }

  /**
   * Clear all completed spans
   */
  clearCompletedSpans(): void {
    this.completedSpans = [];
  }

  /**
   * Get tracing statistics
   */
  getStats(): {
    activeSpans: number;
    completedSpans: number;
    spansByOperation: Record<string, number>;
    spansByStatus: Record<string, number>;
    averageDuration: number;
  } {
    const spansByOperation: Record<string, number> = {};
    const spansByStatus: Record<string, number> = { ok: 0, error: 0 };
    let totalDuration = 0;

    for (const span of this.completedSpans) {
      spansByOperation[span.operationName] = (spansByOperation[span.operationName] ?? 0) + 1;
      const status = span.status || "ok";
      if (spansByStatus[status] !== undefined) {
        spansByStatus[status]++;
      }
      if (span.durationMs) {
        totalDuration += span.durationMs;
      }
    }

    return {
      activeSpans: this.activeSpans.size,
      completedSpans: this.completedSpans.length,
      spansByOperation,
      spansByStatus,
      averageDuration: this.completedSpans.length > 0 ? totalDuration / this.completedSpans.length : 0,
    };
  }

  /**
   * Generate a trace ID (32 hex characters)
   */
  private generateTraceId(parentSpanId?: string): string {
    if (parentSpanId) {
      // Get trace ID from parent span
      const parentSpan = this.activeSpans.get(parentSpanId);
      if (parentSpan) {
        return parentSpan.traceId;
      }
    }
    return this.generateHexId(32);
  }

  /**
   * Generate a span ID (16 hex characters)
   */
  private generateSpanId(): string {
    return this.generateHexId(16);
  }

  /**
   * Generate a hex ID of specified length
   */
  private generateHexId(length: number): string {
    const chars = "0123456789abcdef";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  }

  /**
   * Context manager for automatic span tracking
   */
  withSpan<T>(operationName: string, fn: (span: Span) => Promise<T>): Promise<T> {
    return new Promise(async (resolve, reject) => {
      const span = this.startSpan(operationName);
      try {
        const result = await fn(span);
        this.finishSpan(span.spanId, "ok");
        resolve(result);
      } catch (error) {
        this.finishSpan(span.spanId, "error", error instanceof Error ? error.message : String(error));
        reject(error);
      }
    });
  }
}
