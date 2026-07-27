import { OrganizationRepository, UserRepository, AIAgentRepository, SystemSettingRepository } from './repositories';
import { Logger } from '../monitoring/logger';

export class DatabaseSeeder {
  static seedAll() {
    const orgRepo = new OrganizationRepository();
    const userRepo = new UserRepository();
    const agentRepo = new AIAgentRepository();
    const settingsRepo = new SystemSettingRepository();

    // Check if seeded already
    const isSeeded = localStorage.getItem('gai_db_seeded');
    if (isSeeded === 'true') {
      return;
    }

    Logger.info('Database Seeder: Initializing default enterprise organization workspaces...');

    // 1. Seed Organizations
    const org1 = orgRepo.insert({
      name: 'GrowthAI Corporation',
      slug: 'growthai-corporate',
      status: 'active',
      createdBy: 'seeder',
    });

    const org2 = orgRepo.insert({
      name: 'Quantum Tech Solutions',
      slug: 'quantum-tech-solutions',
      status: 'active',
      createdBy: 'seeder',
    });

    // 2. Seed Default Admins & Clients
    // We'll use a mocked SHA-256 equivalent for simplicity in our state environment
    userRepo.insert({
      organizationId: org1.id,
      name: 'Marcus Aurelius',
      email: 'admin@growthai.co',
      passwordHash: 'gai_hash_admin123', // corresponding to admin123
      role: 'admin',
      status: 'active',
      languagePreference: 'en',
      createdBy: 'seeder',
    });

    userRepo.insert({
      organizationId: org2.id,
      name: 'Jane Doe',
      email: 'client@quantumtech.io',
      passwordHash: 'gai_hash_client123', // corresponding to client123
      role: 'customer',
      status: 'active',
      languagePreference: 'en',
      createdBy: 'seeder',
    });

    // 3. Seed AI Agents
    agentRepo.insert({
      organizationId: org1.id,
      name: 'GrowthCore Titan',
      type: 'concierge',
      status: 'active',
      createdBy: 'seeder',
    });

    agentRepo.insert({
      organizationId: org2.id,
      name: 'Quantum Bot Node',
      type: 'concierge',
      status: 'active',
      createdBy: 'seeder',
    });

    // 4. Seed Settings
    settingsRepo.insert({
      organizationId: org1.id,
      aiName: 'GrowthCore Titan',
      aiTone: 'professional',
      multilingualEnabled: true,
      webhookUrl: 'https://api.growthai.agents/webhooks/v1',
      createdBy: 'seeder',
    });

    settingsRepo.insert({
      organizationId: org2.id,
      aiName: 'Quantum Bot Node',
      aiTone: 'casual',
      multilingualEnabled: true,
      webhookUrl: 'https://api.quantumtech.io/v1/webhook',
      createdBy: 'seeder',
    });

    localStorage.setItem('gai_db_seeded', 'true');
    Logger.info('Database Seeder: Complete. Default records safely written.');
  }
}
