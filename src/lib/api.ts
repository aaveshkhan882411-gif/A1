import { User, Lead, Conversation, Appointment, Notification, ActivityLog } from './state';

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

  // API Key verification check logic
  async verifyApiKey(keyToVerify: string): Promise<boolean> {
    await delay(200);
    const keys = await this.getApiKeys();
    const found = keys.find(k => k.key === keyToVerify);
    return found ? found.status === 'active' : false;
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
    const newInvoice: PaymentInvoice = {
      id: `INV-2025-${String(invoices.length + 1).padStart(3, '0')}`,
      plan: `${planName} Node Subscription`,
      amount,
      status: 'paid',
      date: new Date().toISOString(),
      cardBrand,
      last4
    };
    invoices.unshift(newInvoice);
    localStorage.setItem('gai_invoices', JSON.stringify(invoices));
    return newInvoice;
  }

  // AI Chat and Cognitive Thinking Generator
  async askCognitiveAi(message: string, tone: 'professional' | 'casual' | 'assertive'): Promise<{ response: string; qualifies: boolean; booked: boolean }> {
    await delay(1200); // Simulate thinking engine response delay
    const prompt = message.toLowerCase();
    let response = "That is a stellar inquiry. Let me look at how we can leverage GrowthAI to automate that process for you!";
    let qualifies = false;
    let booked = false;

    // Direct auto-qualification checks based on high budget or scale expression
    if (prompt.includes('budget') || prompt.includes('thousand') || prompt.includes('scale') || prompt.includes('$') || prompt.includes('enterprise') || prompt.includes('million')) {
      qualifies = true;
    }

    if (prompt.includes('schedule') || prompt.includes('book') || prompt.includes('appointment') || prompt.includes('call') || prompt.includes('consultation') || prompt.includes('demo')) {
      booked = true;
    }

    // Tone variations
    if (tone === 'professional') {
      if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('fee')) {
        response = "GrowthAI operates on flexible SLA models: Standard ($1,500/mo), Premium ($2,500/mo), and Enterprise ($25k+). Each plan secures continuous AI learning parameters and SOC2 isolation.";
      } else if (booked) {
        response = "Excellent choice. Our CalendarEngine is ready to lock in an enterprise consultation block. I have opened the scheduler interface. Please input your target date and email.";
      } else if (qualifies) {
        response = "Your enterprise requirements qualify for advanced architectural customization. I've flagged our Solutions Architect network to prioritize your workspace provisioning.";
      } else {
        response = "GrowthAI ensures standard 99.99% response uptime on all customer touchpoints. Let me know what CRM systems you want to interface or whether a voice agent node is required.";
      }
    } else if (tone === 'casual') {
      if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('fee')) {
        response = "We keep pricing simple! Standard is $1,500/mo, Premium is $2,500/mo, and Enterprise custom packages start at $25k. We'll find a fit that maximizes your ROI inside 15 minutes.";
      } else if (booked) {
        response = "Awesome! Let's get together and look at your setup. I have fired up the scheduling wizard. Just pick a time that works best for you!";
      } else if (qualifies) {
        response = "Whoa, that sounds like a fantastic operation you have there! I am fast-tracking your lead query to our executive success squad to design a unique blueprint.";
      } else {
        response = "We're all about making leads conversion fun and completely automated. Let me know what you'd like to build first!";
      }
    } else { // assertive
      if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('fee')) {
        response = "Every minute of unhandled traffic is a high-intent client lost to competitors. At $2,500/mo, our Premium suite pays for itself inside the first 24 hours of autonomous routing.";
      } else if (booked) {
        response = "Stop stalling on lead leakage. I have initialized the calendar scheduling node immediately. Secure your demo slot now to prevent further customer loss.";
      } else if (qualifies) {
        response = "Your scale of operations demands immediate enterprise isolation. Let's close this deployment block today. Solutions team has been dispatched to establish direct line of contact.";
      } else {
        response = "GrowthAI cognitive agents capture 100% of pipeline targets. Choose to automate today and stop letting prospects drop out of your purchase funnel.";
      }
    }

    return { response, qualifies, booked };
  }
}

export const growthAiApi = new GrowthAiBackendApi();
