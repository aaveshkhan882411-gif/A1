import { User } from '../lib/state';

export class AuthService {
  static async authenticateUser(email: string, role: 'admin' | 'client'): Promise<User> {
    // Standard mock network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    let displayName = 'Valued Client';
    let companyName = 'Enterprise Partner Ltd.';

    if (email.toLowerCase().includes('admin')) {
      displayName = 'Marcus Aurelius';
      companyName = 'GrowthAI Corporate';
    } else {
      const namePart = email.split('@')[0];
      displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    }

    return {
      id: `u-${Math.random().toString(16).substring(2, 11)}`,
      name: displayName,
      email: email,
      role: role,
      company: companyName,
    };
  }

  static async registerUser(name: string, email: string, company: string): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      id: `u-${Math.random().toString(16).substring(2, 11)}`,
      name,
      email,
      role: 'client',
      company,
    };
  }
}
