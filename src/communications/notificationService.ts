import { Notification } from '../lib/state';

export class NotificationService {
  static createNotification(
    title: string,
    description: string,
    type: Notification['type']
  ): Notification {
    return {
      id: `n-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      description,
      type,
      read: false,
      timestamp: new Date().toISOString(),
    };
  }
}
