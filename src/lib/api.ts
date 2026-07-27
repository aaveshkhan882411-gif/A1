import { User, Lead, Conversation, Appointment, Notification, ActivityLog } from './state';
import { AiEngine } from '../ai/aiEngine';
import { PaymentService } from '../billing/paymentService';

// Simulated latency helper
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export interface ApiKey {
  key: string;
  name: string;
  createdAt: string;
  status: 'active' | 'revoked';
}

export interface PaymentInvoice {
  id: string;
  plan: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  date: string;
  cardBrand: string;
  last4: string;
}

class GrowthAiBackendApi {
  // Database backup/restore helper
  async exportDatabase(): Promise<string> {
    await delay(600);
    const data = {
      user: localStorage.getItem('gai_user'),
      leads: localStorage.getItem('gai_leads'),
      conversations: localStorage.getItem('gai_conversations'),
      appointments: localStorage.getItem('gai_appointments'),
      notifications: localStorage.getItem('gai_notifications'),
      logs: localStorage.getItem('gai_logs'),
      settings: localStorage.getItem('gai_settings'),
      apiKeys: localStorage.getItem('gai_apikeys'),
      invoices: localStorage.getItem('gai_invoices'),
    };
    return JSON.stringify(data, null, 2);
  }

  async importDatabase(jsonString: string): Promise<boolean> {
    await delay(800);
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.user) localStorage.setItem('gai_user', parsed.user);
      if (parsed.leads) localStorage.setItem('gai_leads', parsed.leads);
      if (parsed.conversations) localStorage.setItem('gai_conversations', parsed.conversations);
      if (parsed.appointments) localStorage.setItem('gai_appointments', parsed.appointments);
      if (parsed.notifications) localStorage.setItem('gai_notifications', parsed.notifications);
      if (parsed.logs) localStorage.setItem('gai_logs', parsed.logs);
      if (parsed.settings) localStorage.setItem('gai_settings', parsed.settings);
      if (parsed.apiKeys) localStorage.setItem('gai_apikeys', parsed.apiKeys);
      if (parsed.invoices) localStorage.setItem('gai_invoices', parsed.invoices);
      return true;
    } catch (e) {
      console.error('Failed to import database JSON schema:', e);
      return false;
    }
  }

  // API Key management
  async getApiKeys(): Promise<ApiKey[]> {
    await delay(300);
    const saved = localStorage.getItem('gai_apikeys');
    if (!saved) {
      const defaultKeys: ApiKey[] = [
        { key: 'gai_live_8a39f9b0c2e34d1', name: 'Production Website Widget', createdAt: new Date(Date.now() - 30 * 86400000).toISOString(), status: 'active' },
        { key: 'gai_test_0e2b1c3d4f5e6a7', name: 'Sandbox Development Console', createdAt: new Date(Date.now() - 5 * 86400000).toISOString(), status: 'active' }
      ];
      localStorage.setItem('gai_apikeys', JSON.stringify(defaultKeys));
      return defaultKeys;
    }
    return JSON.parse(saved);
  }

  async createApiKey(name: string): Promise<ApiKey> {
    await delay(400);
    const keys = await this.getApiKeys();
    const hex = Math.random().toString(16).substring(2, 17);
    const newKey: ApiKey = {
      key: `gai_live_${hex}`,
      name: name || 'Custom Integration Key',
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    keys.push(newKey);
    localStorage.setItem('gai_apikeys', JSON.stringify(keys));
    return newKey;
  }

  async revokeApiKey(keyToRevoke: string): Promise<boolean> {
    await delay(300);
    const keys = await this.getApiKeys();
    const updated = keys.map(k => k.key === keyToRevoke ? { ...k, status: 'revoked' as const } : k);
    localStorage.setItem('gai_apikeys', JSON.stringify(updated));
    return true;
  }

  // Payment Invoices Node
  async getInvoices(): Promise<PaymentInvoice[]> {
    await delay(300);
    const saved = localStorage.getItem('gai_invoices');
    if (!saved) {
      const defaultInvoices: PaymentInvoice[] = [
        { id: 'INV-2025-001', plan: 'Premium Package', amount: 2500, status: 'paid', date: new Date(Date.now() - 25 * 86400000).toISOString(), cardBrand: 'visa', last4: '4242' },
        { id: 'INV-2025-002', plan: 'Premium Package', amount: 2500, status: 'paid', date: new Date(Date.now() - 55 * 86400000).toISOString(), cardBrand: 'visa', last4: '4242' }
      ];
      localStorage.setItem('gai_invoices', JSON.stringify(defaultInvoices));
      return defaultInvoices;
    }
    return JSON.parse(saved);
  }

  async createInvoice(planName: string, amount: number, cardBrand: string, last4: string): Promise<PaymentInvoice> {
    await delay(1200); // Simulate Stripe/Bank processing delays
    const invoices = await this.getInvoices();
    const newInvoice = PaymentService.createMockInvoice(planName, amount, cardBrand, last4, invoices.length + 1);
    invoices.unshift(newInvoice);
    localStorage.setItem('gai_invoices', JSON.stringify(invoices));
    return newInvoice;
  }

  // AI Chat and Cognitive Thinking Generator
  async askCognitiveAi(message: string, tone: 'professional' | 'casual' | 'assertive'): Promise<{ response: string; qualifies: boolean; booked: boolean }> {
    return AiEngine.askCognitiveAi(message, tone);
  }
}

export const growthAiApi = new GrowthAiBackendApi();
