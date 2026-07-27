export interface PricingPlan {
  name: string;
  price: number;
  billingPeriod: string;
  features: string[];
  recommended: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Standard',
    price: 1500,
    billingPeriod: 'month',
    features: [
      '24/7 Cognitive Web Concierge',
      'Google Calendar Syncing',
      'Basic CRM Board Pipeline',
      'Standard Uptime SLA',
    ],
    recommended: false,
  },
  {
    name: 'Premium',
    price: 2500,
    billingPeriod: 'month',
    features: [
      'Everything in Standard',
      'Advanced Multi-Tone Personalities',
      'Bi-directional WhatsApp Integration',
      'Enhanced AI Lead Capture and Routing',
      'SOC2 Sandbox Compliance Security',
    ],
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 25000,
    billingPeriod: 'year',
    features: [
      'Everything in Premium',
      'Private Dedicated AI Routing Node',
      'Unlimited Dynamic Concurrent Chats',
      'Direct Solutions Architect Onboarding',
      'Custom Callback Webhooks & Direct DB Imports',
      'Guaranteed 99.997% Network SLA',
    ],
    recommended: false,
  },
];
