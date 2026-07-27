import { Logger } from '../monitoring/logger';
import { MetricsTracker } from '../monitoring/metrics';

export interface ApiRequest {
  path: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
}

export interface ApiResponse {
  status: number;
  data: any;
  error?: string;
}

export class ServiceMiddleware {
  static async handleRequest(req: ApiRequest, handler: () => Promise<any>): Promise<ApiResponse> {
    const startTime = performance.now();
    Logger.info(`Incoming request: ${req.method} ${req.path}`);
    MetricsTracker.incrementRequestCount();

    try {
      const data = await handler();
      const latency = performance.now() - startTime;
      MetricsTracker.recordLatency(latency);
      Logger.info(`Completed request: ${req.method} ${req.path} in ${latency.toFixed(2)}ms`);
      return { status: 200, data };
    } catch (err: any) {
      const latency = performance.now() - startTime;
      MetricsTracker.recordLatency(latency);
      Logger.error(`Error handling request: ${req.method} ${req.path}`, err);
      return {
        status: err.status || 500,
        data: null,
        error: err.message || 'An unexpected server error occurred.',
      };
    }
  }
}
