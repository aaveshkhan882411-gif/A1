import React, { useState } from 'react';
import { Cpu, HelpCircle, Shield, ArrowRight, Zap, CheckCircle2, RefreshCw } from 'lucide-react';

interface IndustryAgentConfig {
  id: string;
  name: string;
  tagline: string;
  matchScore: number;
  conversionUplift: string;
  avgSla: string;
  primaryPrompt: string;
  channels: string[];
  features: string[];
}

const INDUSTRY_CONFIGS: Record<string, IndustryAgentConfig> = {
  ecommerce: {
    id: 'ecommerce',
    name: 'OmniCart Conversational Retainer',
    tagline: 'Fuzzy match capability for instant abandoned cart retrieval and promo codes.',
    matchScore: 99.4,
    conversionUplift: '+48%',
    avgSla: '4.2 seconds',
    primaryPrompt: 'SYS: You are OmniCart Assistant. Match search tokens for user inquiries, offering targeted coupons on cart exit triggers.',
    channels: ['WhatsApp Webhook', 'Web Chat Concierge', 'SMS Nodes'],
    features: ['Real-time Inventory Mapping', 'One-Click Dynamic Discount Codes', 'Exit-intent Conversion Retainers']
  },
  realestate: {
    id: 'realestate',
    name: 'RealtyCore Scheduler Pro',
    tagline: 'Instant property scheduling and live MLS catalog indexing integrations.',
    matchScore: 98.9,
    conversionUplift: '+35%',
    avgSla: '6.0 seconds',
    primaryPrompt: 'SYS: You are RealtyCore Assistant. Filter user budget/location requirements and book standard open house tours via CalendarEngine.',
    channels: ['Voice Ingress Node', 'Web Chat Widget', 'Instagram DM Sync'],
    features: ['Bi-directional Google Calendar Sync', 'MLS Catalog Fuzzy Matching', 'Lead Budget Tier Qualification']
  },
  healthcare: {
    id: 'healthcare',
    name: 'CareShield Triage Assistant',
    tagline: 'HIPAA & SOC2 sandbox isolated scheduling concierge for clinical providers.',
    matchScore: 99.8,
    conversionUplift: '+52%',
    avgSla: '3.1 seconds',
    primaryPrompt: 'SYS: You are CareShield Clinical Assistant. Follow HIPAA sandbox protocol; triage booking priority based on urgent response rules.',
    channels: ['Encrypted Portal Widget', 'SMS Gateway Sync', 'Voice IVR Hook'],
    features: ['HIPAA Compliant Session Isolation', 'Urgency Triaging Rule Engine', 'Secure Insurance Provider Prefilling']
  },
  saas: {
    id: 'saas',
    name: 'GrowthCore SaaS Titan',
    tagline: 'Technical sales & sandbox demo booker with live developer Webhook triggers.',
    matchScore: 99.9,
    conversionUplift: '+60%',
    avgSla: '2.5 seconds',
    primaryPrompt: 'SYS: You are SaaS Titan. Qualify leads on technical stacks, issue sandbox keys, and dispatch API webhook alerts.',
    channels: ['Developer Portal Keys', 'Vite Site Widget', 'Slack Integration Hub'],
    features: ['Interactive Sandbox Key Generation', 'Custom CRM Pipeline Forwarding', 'Full Audit Logging Logs']
  },
  finance: {
    id: 'finance',
    name: 'WealthGuard Legal & Finance Desk',
    tagline: 'Ultra-secure financial qualifying engine with multi-lingual tone parameters.',
    matchScore: 99.5,
    conversionUplift: '+42%',
    avgSla: '5.1 seconds',
    primaryPrompt: 'SYS: You are WealthGuard Concierge. Qualify portfolio thresholds; follow secure SSL session tokens encryption guidelines.',
    channels: ['Secure Portal Interface', 'Email Verification Node', 'SMS MFA Verification'],
    features: ['SSL Session Encrypted Pipelines', 'Portfolio Scale Auto-Qualifying', 'Multi-Language Compliance Tone Settings']
  }
};

export const InteractiveExplorer: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('saas');
  const [rotationDegrees, setRotationDegrees] = useState<number>(144); // saas index = 3 (3 * 72 = 216 - offset)

  const industries = [
    { id: 'ecommerce', label: 'E-commerce', degrees: 0 },
    { id: 'realestate', label: 'Real Estate', degrees: 72 },
    { id: 'healthcare', label: 'Healthcare', degrees: 144 },
    { id: 'saas', label: 'SaaS & Tech', degrees: 216 },
    { id: 'finance', label: 'Legal & Finance', degrees: 288 },
  ];

  const handleSelectIndustry = (id: string, degrees: number) => {
    setSelectedIndustry(id);
    setRotationDegrees(degrees);
  };

  const currentAgent = INDUSTRY_CONFIGS[selectedIndustry];

  return (
    <section className="py-24 bg-[#06090F] border-t border-obsidian-border relative overflow-hidden">
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-electric-blue/10 border border-electric-blue/30 rounded-full text-[10px] font-bold text-electric-blue uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5 animate-spin" /> Interactive Capability Node
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Industry Agent Rotary Interface
          </h2>
          <p className="text-xs text-gray-400">
            Fuzzy match tailored cognitive agent workflows across key industry sectors. Select an industry on our premium rotary wheel to view targeted performance metrics.
          </p>
        </div>

        {/* Rotary Hub Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* ROTARY DIAL CONTROL PANEL */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8">
            <div className="relative w-80 h-80 flex items-center justify-center bg-gradient-to-b from-[#080C14] to-transparent border border-obsidian-border rounded-full p-8 shadow-[0_0_50px_rgba(0,240,255,0.02)]">

              {/* Central Glowing Shield Core */}
              <div className="absolute w-36 h-36 bg-[#06090F] border-2 border-electric-blue/45 rounded-full flex flex-col items-center justify-center p-4 text-center z-20 shadow-[0_0_30px_rgba(0,240,255,0.15)]">
                <span className="text-[9px] text-gray-500 font-extrabold uppercase tracking-widest">GrowthAI Core</span>
                <span className="text-sm font-black text-white uppercase mt-0.5 tracking-tight">Titan Match</span>
                <span className="text-[10px] text-electric-blue font-bold mt-1.5 bg-electric-blue/10 px-2 py-0.5 rounded-full">
                  {currentAgent.matchScore}% Score
                </span>
              </div>

              {/* Rotary Pointer Tick */}
              <div
                className="absolute w-full h-full rounded-full transition-transform duration-700 ease-out z-10 pointer-events-none"
                style={{ transform: `rotate(${rotationDegrees}deg)` }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2.5 h-6 bg-gradient-to-b from-electric-blue to-blue-500 rounded-full shadow-[0_0_15px_rgba(0,240,255,0.8)]" />
              </div>

              {/* Orbital Buttons */}
              <div className="absolute inset-0 w-full h-full rounded-full z-15">
                {industries.map((ind, idx) => {
                  const isActive = ind.id === selectedIndustry;
                  // Positions around circle
                  const angle = (idx * 72) * (Math.PI / 180);
                  const radius = 115; // px from center
                  const x = Math.sin(angle) * radius;
                  const y = -Math.cos(angle) * radius;

                  return (
                    <button
                      key={ind.id}
                      onClick={() => handleSelectIndustry(ind.id, idx * 72)}
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                        left: 'calc(50% - 32px)',
                        top: 'calc(50% - 32px)'
                      }}
                      className={`absolute w-16 h-16 rounded-full flex items-center justify-center text-[9px] font-black uppercase text-center p-2.5 transition-all border shadow-lg ${
                        isActive
                          ? 'bg-electric-blue border-electric-blue text-black font-extrabold scale-110 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                          : 'bg-obsidian border-obsidian-border text-gray-400 hover:text-white hover:border-electric-blue/30 hover:scale-105'
                      }`}
                    >
                      {ind.label}
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Quick Helper Tip */}
            <div className="flex items-center gap-2 text-[11px] text-gray-500 italic bg-obsidian-light/45 px-4 py-2 rounded-xl border border-obsidian-border">
              <Zap className="w-3.5 h-3.5 text-electric-blue animate-pulse" />
              Click an industrial node to rotate the fuzzy mapping engine.
            </div>
          </div>

          {/* FUZZY MATCH PERFORMANCE DETAILS */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-electric-blue/20 bg-gradient-to-br from-[#080C14] to-transparent space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-obsidian-border pb-4">
              <div>
                <span className="text-[10px] bg-electric-blue/10 text-electric-blue border border-electric-blue/30 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                  Target SLA: {currentAgent.avgSla}
                </span>
                <h3 className="text-xl font-black text-white mt-1.5 uppercase tracking-tight">
                  {currentAgent.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-500 uppercase block font-bold">Conversion Improvement</span>
                <span className="text-2xl font-black text-emerald-400">{currentAgent.conversionUplift}</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              {currentAgent.tagline} Use continuous private database sandboxes to deploy specialized language parameters tailored precisely to compliance, scheduling frequency, and client qualification metrics.
            </p>

            {/* Primary Action Prompt Console */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Primary Bot Prompts Strategy</span>
              <code className="block bg-[#06090F] border border-obsidian-border/80 p-3.5 rounded-lg text-[10px] text-gray-300 font-mono leading-relaxed whitespace-pre-wrap select-all">
                {currentAgent.primaryPrompt}
              </code>
            </div>

            {/* Channels & Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-obsidian-border/50 text-xs">
              <div className="space-y-2">
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Available Channels</span>
                <div className="flex flex-wrap gap-2">
                  {currentAgent.channels.map((chan) => (
                    <span key={chan} className="px-2.5 py-1 bg-obsidian border border-obsidian-border rounded text-[10px] text-gray-300 font-bold">
                      {chan}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Premium Capabilities</span>
                <ul className="space-y-1.5">
                  {currentAgent.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-1.5 text-gray-300 text-[11px] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
