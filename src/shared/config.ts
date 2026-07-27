export const CONFIG = {
  growthAiEndpoint: import.meta.env.VITE_GROWTHAI_ENDPOINT || 'https://api.growthai.agents/webhooks/v1',
  accuracy: import.meta.env.VITE_GROWTHAI_ACCURACY || '99.98%',
  defaultTone: 'professional' as const,
  sessionTimeoutMs: 600000, // 10 minutes
  slaThresholdMs: 1500,     // 1.5s cognitive agent response target
};
