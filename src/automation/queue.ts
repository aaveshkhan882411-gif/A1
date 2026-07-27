import { Logger } from '../monitoring/logger';

export interface BackgroundJob {
  id: string;
  taskName: string;
  payload: any;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  attempts: number;
}

export class JobQueueSystem {
  private static queue: BackgroundJob[] = [];
  private static isPolling = false;

  static addJob(taskName: string, payload: any): string {
    const jobId = `job-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newJob: BackgroundJob = {
      id: jobId,
      taskName,
      payload,
      status: 'pending',
      attempts: 0,
    };
    this.queue.push(newJob);
    Logger.info(`Job added to queue: ${taskName} [${jobId}]`);
    this.triggerProcessing();
    return jobId;
  }

  private static triggerProcessing() {
    if (this.isPolling) return;
    this.isPolling = true;
    this.poll();
  }

  private static async poll() {
    const job = this.queue.find((j) => j.status === 'pending');
    if (!job) {
      this.isPolling = false;
      return;
    }

    job.status = 'processing';
    job.attempts++;
    Logger.info(`Processing background job: ${job.taskName} [${job.id}] (Attempt ${job.attempts})`);

    try {
      await new Promise((resolve) => setTimeout(resolve, 100)); // Simulated processing delay
      job.status = 'completed';
      Logger.info(`Job completed: ${job.taskName} [${job.id}]`);
    } catch (err) {
      job.status = 'failed';
      Logger.error(`Job failed: ${job.taskName} [${job.id}]`, err);
    }

    // Keep polling
    this.poll();
  }

  static getJobs(): BackgroundJob[] {
    return [...this.queue];
  }
}
