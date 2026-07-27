import { RefreshTokenRepository } from '../database/repositories';
import { RefreshToken } from '../database/schema';
import { Logger } from '../monitoring/logger';

export interface ActiveSession {
  sessionId: string;
  userId: string;
  email: string;
  deviceType: string;
  ipAddress: string;
  lastActive: string;
}

export class SessionManager {
  private static tokenRepo = new RefreshTokenRepository();

  static generateSessionToken(userId: string): string {
    return `session_${userId}_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
  }

  static createRefreshToken(userId: string): RefreshToken {
    const token = `refresh_${Date.now()}_${Math.random().toString(36).substring(2, 12)}`;
    const expiresAt = new Date(Date.now() + 30 * 86400000).toISOString(); // 30 days

    Logger.info(`SessionManager: Issuing refresh token for user ${userId}`);
    return this.tokenRepo.insert({
      userId,
      token,
      expiresAt,
      createdBy: 'session_manager',
    });
  }

  static getActiveSessions(userId: string): ActiveSession[] {
    const saved = localStorage.getItem(`gai_sessions_${userId}`);
    return saved ? JSON.parse(saved) : [
      {
        sessionId: `sess-${Date.now()}`,
        userId,
        email: 'user@growthai.co',
        deviceType: 'Desktop Web (Chrome/Vite)',
        ipAddress: '127.0.0.1',
        lastActive: new Date().toISOString(),
      }
    ];
  }

  static terminateSession(userId: string, sessionId: string) {
    const sessions = this.getActiveSessions(userId);
    const updated = sessions.filter((s) => s.sessionId !== sessionId);
    localStorage.setItem(`gai_sessions_${userId}`, JSON.stringify(updated));
    Logger.info(`SessionManager: Session ${sessionId} terminated.`);
  }
}
