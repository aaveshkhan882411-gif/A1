export interface KnowledgeDocument {
  id: string;
  topic: string;
  keywords: string[];
  content: string;
}

export class KnowledgeBaseService {
  private static mockDatabase: KnowledgeDocument[] = [
    {
      id: 'kb-1',
      topic: 'SLA standard guarantees',
      keywords: ['sla', 'guarantee', 'uptime', 'response'],
      content: 'Standard packages provide a 99.9% response uptime. Premium yields 99.99%. Enterprise locks 99.997% dedicated routing stability guarantees.',
    },
    {
      id: 'kb-2',
      topic: 'SOC2 & compliance policies',
      keywords: ['soc2', 'compliance', 'security', 'privacy', 'gdpr'],
      content: 'GrowthAI runs absolute sandboxed isolate credentials storage. Secure tokens remain restricted inside separate persistent local memory structures.',
    },
    {
      id: 'kb-3',
      topic: 'Integration targets',
      keywords: ['integration', 'whatsapp', 'crm', 'webhook', 'sync'],
      content: 'Bidirectional sync operations map comfortably to Google Calendar, Outlook, standard WhatsApp APIs, HubSpot, and custom REST hook arrays.',
    },
  ];

  static semanticSearch(query: string): string | null {
    const clean = query.toLowerCase();
    const match = this.mockDatabase.find((doc) =>
      doc.keywords.some((keyword) => clean.includes(keyword)) ||
      doc.topic.toLowerCase().includes(clean)
    );
    return match ? match.content : null;
  }
}
