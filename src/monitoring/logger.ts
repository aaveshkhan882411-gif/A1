import { ActivityLog } from '../lib/state';

export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export interface StructuredLog {
  timestamp: string;
  level: LogLevel;
  message: string;
  details?: any;
}

export class Logger {
  private static getLogHistory(): StructuredLog[] {
    try {
      const saved = localStorage.getItem('gai_structured_logs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  private static saveLog(log: StructuredLog) {
    try {
      const logs = this.getLogHistory();
      logs.unshift(log);
      // Cap logs at 100 entries
      if (logs.length > 100) logs.pop();
      localStorage.setItem('gai_structured_logs', JSON.stringify(logs));
    } catch {
      // Storage full or unavailable
    }
  }

  static info(message: string, details?: any) {
    this.log('info', message, details);
  }

  static warn(message: string, details?: any) {
    this.log('warn', message, details);
  }

  static error(message: string, details?: any) {
    this.log('error', message, details);
  }

  static debug(message: string, details?: any) {
    this.log('debug', message, details);
  }

  private static log(level: LogLevel, message: string, details?: any) {
    const logEntry: StructuredLog = {
      timestamp: new Date().toISOString(),
      level,
      message,
      details: details ? JSON.parse(JSON.stringify(details)) : undefined,
    };

    // Print formatted log entry to development console
    const color = level === 'error' ? '\x1b[31m' : level === 'warn' ? '\x1b[33m' : level === 'info' ? '\x1b[36m' : '\x1b[90m';
    console.log(`${color}[${logEntry.timestamp}] [${level.toUpperCase()}] ${message}\x1b[0m`, details || '');

    this.saveLog(logEntry);
  }

  static getLogs(): StructuredLog[] {
    return this.getLogHistory();
  }

  static createActivityLog(action: string, performedBy: string, details?: string): ActivityLog {
    return {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      action,
      performedBy,
      timestamp: new Date().toISOString(),
      details,
    };
  }
}
