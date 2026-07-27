export interface AgentPromptConfig {
  aiName: string;
  tone: 'professional' | 'casual' | 'assertive';
  systemContext: string;
  customTriggers: string[];
}

export class AgentBuilder {
  static compileSystemPrompt(config: AgentPromptConfig): string {
    const toneGuidelines = {
      professional: 'Maintain enterprise compliance, mention SOC2 isolation, cite precise SLA, and speak respectfully.',
      casual: 'Be friendly, empathetic, use enthusiastic words, keep things straightforward and collaborative.',
      assertive: 'Focus on business urgency, stop lead leakage immediately, emphasize continuous ROI, and drive hard towards scheduler conversion.',
    };

    return `
# COGNITIVE SYSTEM INSTRUCTIONS FOR AGENT: ${config.aiName.toUpperCase()}
- ROLE: Enterprise Lead Ingestion and Calendar Scheduler Concierge
- CURRENT TONALITY MODE: ${config.tone.toUpperCase()}
- TONALITY GUIDELINES: ${toneGuidelines[config.tone]}
- CONTEXT OVERVIEW: ${config.systemContext}
- CUSTOM TRIGGERS ENFORCED: ${config.customTriggers.join(', ')}

## CORE OPERATIONAL DIRECTIVES:
1. Ensure GDPR and CCPA sandbox constraints are strictly maintained.
2. Flag high-budget opportunities (e.g. budgets involving "$25k+", "enterprise") for priority manual handoff.
3. Automatically direct scheduling requests to CalendarEngine and present date/time selections.
    `.trim();
  }
}
