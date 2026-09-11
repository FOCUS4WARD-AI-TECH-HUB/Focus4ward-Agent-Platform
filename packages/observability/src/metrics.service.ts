import { z } from "zod";

export const MetricTypeSchema = z.enum(["counter", "gauge", "histogram", "summary"]);
export type MetricType = z.infer<typeof MetricTypeSchema>;

export const MetricSchema = z.object({
  name: z.string().min(1).max(255),
  type: MetricTypeSchema,
  value: z.number(),
  tags: z.record(z.string(), z.string()).optional(),
  timestamp: z.coerce.date(),
});

export type Metric = z.infer<typeof MetricSchema>;

export class MetricsService {
  private metrics: Map<string, Metric[]> = new Map();
  private histograms: Map<string, number[]> = new Map();
  private maxMetricsPerKey: number = 10000;

  /**
   * Increment a counter metric
   */
  increment(name: string, value: number = 1, tags?: Record<string, string>): void {
    this.recordMetric(name, "counter", value, tags);
  }

  /**
   * Decrement a counter metric
   */
  decrement(name: string, value: number = 1, tags?: Record<string, string>): void {
    this.recordMetric(name, "counter", -value, tags);
  }

  /**
   * Set a gauge metric
   */
  gauge(name: string, value: number, tags?: Record<string, string>): void {
    this.recordMetric(name, "gauge", value, tags);
  }

  /**
   * Record a histogram value
   */
  histogram(name: string, value: number, tags?: Record<string, string>): void {
    const key = this.getMetricKey(name, tags);
    if (!this.histograms.has(key)) {
      this.histograms.set(key, []);
    }
    
    const values = this.histograms.get(key)!;
    values.push(value);
    
    // Calculate percentiles
    const sorted = [...values].sort((a, b) => a - b);
    const p50 = this.percentile(sorted, 50);
    const p95 = this.percentile(sorted, 95);
    const p99 = this.percentile(sorted, 99);
    
    // Record percentiles as separate metrics
    this.recordMetric(`${name}_p50`, "gauge", p50, tags);
    this.recordMetric(`${name}_p95`, "gauge", p95, tags);
    this.recordMetric(`${name}_p99`, "gauge", p99, tags);
    this.recordMetric(`${name}_count`, "counter", values.length, tags);
    this.recordMetric(`${name}_sum`, "counter", values.reduce((a, b) => a + b, 0), tags);
  }

  /**
   * Record a summary value
   */
  summary(name: string, value: number, tags?: Record<string, string>): void {
    const key = this.getMetricKey(name, tags);
    if (!this.histograms.has(key)) {
      this.histograms.set(key, []);
    }
    
    const values = this.histograms.get(key)!;
    values.push(value);
    
    // Calculate summary statistics
    const sorted = [...values].sort((a, b) => a - b);
    const count = values.length;
    const sum = values.reduce((a, b) => a + b, 0);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const avg = sum / count;
    
    this.recordMetric(`${name}_count`, "counter", count, tags);
    this.recordMetric(`${name}_sum`, "counter", sum, tags);
    this.recordMetric(`${name}_min`, "gauge", min ?? 0, tags);
    this.recordMetric(`${name}_max`, "gauge", max ?? 0, tags);
    this.recordMetric(`${name}_avg`, "gauge", avg ?? 0, tags);
  }

  /**
   * Record a generic metric
   */
  private recordMetric(name: string, type: MetricType, value: number, tags?: Record<string, string>): void {
    const key = this.getMetricKey(name, tags);
    
    if (!this.metrics.has(key)) {
      this.metrics.set(key, []);
    }
    
    const metrics = this.metrics.get(key)!;
    metrics.push({
      name,
      type,
      value,
      tags,
      timestamp: new Date(),
    });
    
    // Trim metrics if exceeded
    if (metrics.length > this.maxMetricsPerKey) {
      metrics.shift();
    }
  }

  /**
   * Get metric key from name and tags
   */
  private getMetricKey(name: string, tags?: Record<string, string>): string {
    if (!tags) return name;
    
    const tagString = Object.entries(tags)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join(",");
    
    return `${name}:${tagString}`;
  }

  /**
   * Calculate percentile
   */
  private percentile(sorted: number[], p: number): number {
    if (sorted.length === 0) return 0;
    const index = Math.ceil((p / 100) * sorted.length) - 1;
    return sorted[Math.max(0, index)] ?? 0;
  }

  /**
   * Get metrics with optional filtering
   */
  getMetrics(filters?: {
    name?: string;
    type?: MetricType;
    tags?: Record<string, string>;
    since?: Date;
    limit?: number;
  }): Metric[] {
    let allMetrics: Metric[] = [];

    for (const metrics of this.metrics.values()) {
      allMetrics.push(...metrics);
    }

    if (filters?.name) {
      allMetrics = allMetrics.filter(m => m.name === filters.name);
    }

    if (filters?.type) {
      allMetrics = allMetrics.filter(m => m.type === filters.type);
    }

    if (filters?.tags) {
      allMetrics = allMetrics.filter(m => {
        if (!m.tags) return false;
        for (const [key, value] of Object.entries(filters.tags || {})) {
          if (m.tags[key] !== value) return false;
        }
        return true;
      });
    }

    if (filters?.since) {
      allMetrics = allMetrics.filter(m => m.timestamp >= filters.since!);
    }

    if (filters?.limit) {
      allMetrics = allMetrics.slice(-filters.limit);
    }

    return allMetrics;
  }

  /**
   * Get current value of a gauge
   */
  getGauge(name: string, tags?: Record<string, string>): number | undefined {
    const metrics = this.getMetrics({ name, type: "gauge", tags });
    return metrics.length > 0 ? metrics[metrics.length - 1]?.value : undefined;
  }

  /**
   * Get total value of a counter
   */
  getCounter(name: string, tags?: Record<string, string>): number {
    const metrics = this.getMetrics({ name, type: "counter", tags });
    return metrics.reduce((sum, m) => sum + m.value, 0);
  }

  /**
   * Get histogram percentiles
   */
  getHistogramPercentiles(name: string, tags?: Record<string, string>): {
    p50: number;
    p95: number;
    p99: number;
    count: number;
  } | undefined {
    const p50 = this.getGauge(`${name}_p50`, tags);
    const p95 = this.getGauge(`${name}_p95`, tags);
    const p99 = this.getGauge(`${name}_p99`, tags);
    const count = this.getCounter(`${name}_count`, tags);

    if (p50 === undefined || p95 === undefined || p99 === undefined) {
      return undefined;
    }

    return { p50, p95, p99, count };
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics.clear();
    this.histograms.clear();
  }

  /**
   * Clear metrics for a specific name
   */
  clearMetric(name: string): void {
    for (const key of this.metrics.keys()) {
      if (key.startsWith(name)) {
        this.metrics.delete(key);
      }
    }
    
    for (const key of this.histograms.keys()) {
      if (key.startsWith(name)) {
        this.histograms.delete(key);
      }
    }
  }

  /**
   * Get metrics statistics
   */
  getStats(): {
    totalMetrics: number;
    metricsByName: Record<string, number>;
    metricsByType: Record<string, number>;
  } {
    const metricsByName: Record<string, number> = {};
    const metricsByType: Record<string, number> = {};

    for (const metrics of this.metrics.values()) {
      for (const metric of metrics) {
        metricsByName[metric.name] = (metricsByName[metric.name] || 0) + 1;
        metricsByType[metric.type] = (metricsByType[metric.type] || 0) + 1;
      }
    }

    let totalMetrics = 0;
    for (const metrics of this.metrics.values()) {
      totalMetrics += metrics.length;
    }

    return {
      totalMetrics,
      metricsByName,
      metricsByType,
    };
  }

  /**
   * Export metrics in Prometheus format
   */
  exportPrometheus(): string {
    const lines: string[] = [];

    for (const [key, metrics] of this.metrics.entries()) {
      if (metrics.length === 0) continue;

      const latest = metrics[metrics.length - 1];
      if (!latest) continue;

      const tagString = latest.tags 
        ? Object.entries(latest.tags)
            .map(([k, v]) => `${k}="${v}"`)
            .join(",")
        : "";

      lines.push(`# TYPE ${latest.name} ${latest.type}`);
      lines.push(`${latest.name}{${tagString}} ${latest.value} ${latest.timestamp.getTime()}`);
    }

    return lines.join("\n");
  }
}
