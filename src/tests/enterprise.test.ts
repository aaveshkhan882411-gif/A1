import { describe, it, expect, beforeAll } from 'vitest';
import { OrganizationRepository, UserRepository } from '../database/repositories';
import { AuthController } from '../auth/authController';
import { OtpVerification } from '../auth/otp';

// Polyfill mock localStorage for headless test runner
if (typeof localStorage === 'undefined') {
  const mockStorage: Record<string, string> = {};
  (globalThis as any).localStorage = {
    getItem: (key: string) => mockStorage[key] || null,
    setItem: (key: string, value: string) => { mockStorage[key] = value; },
    removeItem: (key: string) => { delete mockStorage[key]; },
    clear: () => { Object.keys(mockStorage).forEach(key => delete mockStorage[key]); },
    length: 0,
    key: (index: number) => Object.keys(mockStorage)[index] || null,
  };
}

describe('GrowthAI Enterprise Database & Security Integration Test Suite', () => {
  const orgRepo = new OrganizationRepository();
  const userRepo = new UserRepository();

  beforeAll(() => {
    localStorage.clear();
  });

  describe('Multi-Tenant Database Isolation & ORM', () => {
    it('should correctly insert organizations and enforce tenant boundaries', () => {
      const org1 = orgRepo.insert({ name: 'Alpha Tenant', slug: 'alpha', status: 'active', createdBy: 'test' });
      const org2 = orgRepo.insert({ name: 'Beta Tenant', slug: 'beta', status: 'active', createdBy: 'test' });

      // Insert User under Org 1
      const user = userRepo.insert({
        organizationId: org1.id,
        name: 'John Alpha',
        email: 'john@alpha.co',
        passwordHash: 'hashed',
        role: 'team_member',
        status: 'active',
        languagePreference: 'en',
        createdBy: 'test',
      });

      // Find John Alpha under Org 1
      const foundInOrg1 = userRepo.findMany(org1.id, (u) => u.id === user.id);
      expect(foundInOrg1.length).toBe(1);

      // Verify John Alpha is invisible under Org 2 (multi-tenant isolation boundary)
      const foundInOrg2 = userRepo.findMany(org2.id, (u) => u.id === user.id);
      expect(foundInOrg2.length).toBe(0);
    });

    it('should correctly filter soft-deleted records', () => {
      const org = orgRepo.insert({ name: 'Deleted Org Ltd.', slug: 'del-org', status: 'active', createdBy: 'test' });

      const user = userRepo.insert({
        organizationId: org.id,
        name: 'Temporary User',
        email: 'temp@org.co',
        passwordHash: 'hashed',
        role: 'team_member',
        status: 'active',
        languagePreference: 'en',
        createdBy: 'test',
      });

      // Confirm exists
      expect(userRepo.findById(org.id, user.id)).not.toBeNull();

      // Soft delete user
      userRepo.delete(org.id, user.id, 'admin');

      // Verify filtered out
      expect(userRepo.findById(org.id, user.id)).toBeNull();
    });
  });

  describe('Secure Authentication & Password Hashing', () => {
    it('should hash passwords cryptographically and verify matching hashes', async () => {
      const pw = 'super_secure_password';
      const hash1 = await AuthController.hashPassword(pw);
      const hash2 = await AuthController.hashPassword(pw);

      expect(hash1).toBe(hash2);
      expect(hash1).not.toBe(pw);
    });
  });

  describe('OTP Challenge Handshakes', () => {
    it('should generate a 6-digit OTP code and consume successfully', () => {
      const email = 'verify@growthai.com';
      const code = OtpVerification.generateOtp(email);

      expect(code.length).toBe(6);

      // Verify match
      const verified = OtpVerification.verifyOtp(email, code);
      expect(verified).toBe(true);

      // Check second verification fails (consumed code)
      const reVerified = OtpVerification.verifyOtp(email, code);
      expect(reVerified).toBe(false);
    });
  });
});
