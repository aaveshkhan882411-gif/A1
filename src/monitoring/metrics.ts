export interface TelemetryMetrics {
  totalRequests: number;
  averageLatencyMs: number;
  latencies: number[];
  concurrentSessions: number;
  throughputPerMin: number;
}

export class MetricsTracker {
  private static totalRequests = 0;
  private static latencies: number[] = [];
  private static concurrentSessions = 1;

  static incrementRequestCount() {
    this.totalRequests++;
  }

  static recordLatency(ms: number) {
    this.latencies.push(ms);
    if (this.latencies.length > 50) {
      this.latencies.shift(); // Keep moving window
    }
  }

  static setConcurrentSessions(count: number) {
    this.concurrentSessions = count;
  }

  static getMetrics(): TelemetryMetrics {
    const avg = this.latencies.length > 0
      ? this.latencies.reduce((a, b) => a + b, 0) / this.latencies.length
      : 0;

    return {
      totalRequests: this.totalRequests,
      averageLatencyMs: Number(avg.toFixed(2)),
      latencies: [...this.latencies],
      concurrentSessions: this.concurrentSessions,
      throughputPerMin: this.totalRequests > 0 ? Math.ceil(this.totalRequests / 1.5) : 0,
    };
  }
}
