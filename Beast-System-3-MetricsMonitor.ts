// Beast-System-3-MetricsMonitor.ts
// Unified metrics and monitoring engine for Beast System 3.0

type MetricValue = number | string;

interface Metric {
  name: string;
  value: MetricValue;
  timestamp: number;
}

export class MetricsMonitor {
  private metrics: Metric[] = [];

  // ---- RECORD METRIC ----
  record(name: string, value: MetricValue): void {
    this.metrics.push({
      name,
      value,
      timestamp: Date.now()
    });

    if (this.metrics.length > 5000) {
      this.metrics.shift();
    }
  }

  // ---- MODULE HEALTH ----
  moduleHealth(moduleId: string, status: string): void {
    this.record(`module.${moduleId}.status`, status);
  }

  // ---- WORKFLOW PERFORMANCE ----
  workflowTime(workflowId: string, ms: number): void {
    this.record(`workflow.${workflowId}.duration`, ms);
  }

  // ---- API LATENCY ----
  apiLatency(route: string, ms: number): void {
    this.record(`api.${route}.latency`, ms);
  }

  // ---- ERROR RATE ----
  error(event: string): void {
    this.record(`error.${event}`, 1);
  }

  // ---- SYSTEM STABILITY ----
  stability(score: number): void {
    this.record("system.stability", score);
  }

  // ---- GET ALL METRICS ----
  getMetrics(): Metric[] {
    return this.metrics;
  }

  // ---- FILTER METRICS ----
  getByPrefix(prefix: string): Metric[] {
    return this.metrics.filter(m => m.name.startsWith(prefix));
  }
}
