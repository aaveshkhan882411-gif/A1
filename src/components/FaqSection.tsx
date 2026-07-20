import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const list = [
    {
      q: "What is GrowthAI Agents exactly?",
      a: "GrowthAI Agents is an enterprise-grade cognitive automation SaaS platform. We design and deploy autonomous AI workforces specializing in lead qualification, bidirectional scheduling, CRM entry automation, and low-latency voice answering. Our sole focus is: Never Miss a Lead. Every Customer. Every Time."
    },
    {
      q: "How does the AI assistant handle human handoff?",
      a: "Our AI agents are built to recognize complex intent flags. When a customer directly requests human support, asks about high-budget packages, or shows frustration, the system seamlessly triggers a secure Human Handoff status flag, immediately notifying human teams via CRM dashboard or integrated webhooks."
    },
    {
      q: "Which messaging & CRM networks are supported?",
      a: "We support HubSpot, Salesforce, Zoho, WhatsApp Business API, Slack, Twilio, and direct proprietary API endpoints out of the box using modular integration structures."
    },
    {
      q: "Are the data and interactions secure?",
      a: "Absolutely. GrowthAI Agents operates with private database schema configurations, premium SOC2 compliant encryption protocols, fully secure cookie/session layers, and strictly configured administrative access roles."
    },
    {
      q: "What is the timeline for deployment?",
      a: "Standard agents can be customized and enabled on your websites in 10-15 minutes using pre-engineered widgets. Enterprise configurations and custom voice/acoustic training typically require 2-3 business days."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" /> Core Intelligence
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Frequently Asked Queries
          </h2>
          <p className="text-sm text-gray-400">
            Get instant architectural answers about onboarding, security boundaries, and cognitive agent behaviors.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {list.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-obsidian-border overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-[#0E131F]/40 transition-colors"
                >
                  <span className="text-sm font-bold text-white pr-4">{item.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-electric-blue" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {isOpen && (
                  <div className="p-6 pt-0 border-t border-obsidian-border bg-obsidian-light/30">
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
