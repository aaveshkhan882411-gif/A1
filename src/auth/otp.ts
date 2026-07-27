import { Logger } from '../monitoring/logger';

export interface OtpChallenge {
  email: string;
  code: string;
  expiresAt: string;
}

export class OtpVerification {
  private static activeOtps: OtpChallenge[] = [];

  static generateOtp(email: string): string {
    // Generate secure 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60000).toISOString(); // 5 minutes validity

    // Store in-memory
    this.activeOtps = this.activeOtps.filter((c) => c.email !== email); // Remove previous challenge
    this.activeOtps.push({ email, code, expiresAt });

    Logger.info(`OtpVerification: Generated code [${code}] for ${email}. Expires in 5 minutes.`);
    return code;
  }

  static verifyOtp(email: string, code: string): boolean {
    const challenge = this.activeOtps.find((c) => c.email === email);
    if (!challenge) {
      Logger.warn(`OtpVerification: Verification failed. No active challenge found for ${email}.`);
      return false;
    }

    const isExpired = new Date(challenge.expiresAt) < new Date();
    if (isExpired) {
      Logger.warn(`OtpVerification: Verification failed. Code has expired for ${email}.`);
      this.activeOtps = this.activeOtps.filter((c) => c.email !== email);
      return false;
    }

    const isMatch = challenge.code === code;
    if (isMatch) {
      Logger.info(`OtpVerification: Successfully verified OTP code for ${email}`);
      this.activeOtps = this.activeOtps.filter((c) => c.email !== email); // Consume code
      return true;
    }

    Logger.warn(`OtpVerification: Failed attempt. Incorrect OTP code provided for ${email}.`);
    return false;
  }

  // MULTI-TENANT ISOLATION SANITY AUDITOR
  static enforceOrganizationIsolation(currentUserOrgId: string, resourceOrgId: string): void {
    if (currentUserOrgId !== resourceOrgId) {
      Logger.error(`SECURITY THREAT: Multi-tenant breach attempted. Org [${currentUserOrgId}] requested resource belonging to Org [${resourceOrgId}].`);
      throw new Error('SECURITY_BREACH_BREACHED_ORGANIZATION_ISOLATION_DETECTED');
    }
  }
}
