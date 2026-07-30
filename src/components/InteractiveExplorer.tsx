import React, { useState } from 'react';
import {
  Sparkles,
  Cpu,
  RefreshCw,
  Globe,
  Database,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
  RotateCw
} from 'lucide-react';

interface IndustryNode {
  id: string;
  name: string;
  slug: string;
  accuracy: string;
  channel: string;
  unstructuredPrompt: string;
  extractedEntity: Record<string, any>;
  recommendedAgent: string;
  benefits: string[];
}

const INDUSTRIES: IndustryNode[] = [
  {
    id: 'ind-1',
    name: 'E-Commerce & Retail',
    slug: 'ecommerce',
    accuracy: '99.84%',
    channel: 'WhatsApp & Web Concierge',
    unstructuredPrompt: 'hey can u look up if u guys ship custom titanium rings to pariss by next week? also i got like 500 bucks budget',
    extractedEntity: {
      intent: "shipping_and_quote_query",
      entities: {
        product: "custom titanium rings",
        destination: "Paris, France",
        timeline: "next week",
        budget_limit: 500
      },
      confidence: 0.9984
    },
    recommendedAgent: 'GrowthCore Commerce Titan V1',
    benefits: ['Zero shopping cart abandonments', 'Instant dynamic international quotes', 'Direct Shopify checkout deep-linking']
  },
  {
    id: 'ind-2',
    name: 'Real Estate & Brokerage',
    slug: 'realestate',
    accuracy: '99.78%',
    channel: 'Voice Call & SMS Gateway',
    unstructuredPrompt: 'Looking for a 3-bed luxury condo in downtown Miami, max budget is 2.5 million. Can we schedule a virtual walkthrough tomorrow morning?',
    extractedEntity: {
      intent: "property_walkthrough_booking",
      entities: {
        property_type: "condominium",
        features: ["3-bedroom", "luxury"],
        location: "Downtown Miami",
        max_budget: 2500000,
        schedule_target: "tomorrow morning"
      },
      confidence: 0.9978
    },
    recommendedAgent: 'GrowthCore Estate Agent V2',
    benefits: ['Bidirectional MLS listings mapping', ' Bidirectional Google Calendar lock-ins', 'Automatic pre-qualification screening']
  },
  {
    id: 'ind-3',
    name: 'Fintech & Banking',
    slug: 'fintech',
    accuracy: '99.96%',
    channel: 'Encrypted Web Portal',
    unstructuredPrompt: 'I want to scale our API integration node to handle 10k messages per second and get premium tier billing. Can someone contact my CFO at finance@quantumtech.io?',
    extractedEntity: {
      intent: "enterprise_scale_upgrade",
      entities: {
        integration_node: "API scaling",
        throughput_target: "10,000 mps",
        billing_tier: "Premium/Enterprise",
        cfo_email: "finance@quantumtech.io"
      },
      confidence: 0.9996
    },
    recommendedAgent: 'GrowthCore Ledger Analyst V1',
    benefits: ['SOC2 Type II data sanitization', 'Direct API key generation pipelines', 'Automated corporate credit card routing']
  },
  {
    id: 'ind-4',
    name: 'SaaS & Enterprise B2B',
    slug: 'saas',
    accuracy: '99.89%',
    channel: 'Slack & Email Outreach',
    unstructuredPrompt: 'We are looking to transition 50 seats from HubSpot to your agent console. Do you provide white-glove migration services starting next month?',
    extractedEntity: {
      intent: "platform_migration_request",
      entities: {
        target_seats: 50,
        legacy_crm: "HubSpot",
        required_service: "white-glove migration",
        target_date: "next month"
      },
      confidence: 0.9989
    },
    recommendedAgent: 'GrowthCore Migration Architect',
    benefits: ['15-minute standard setup SLA', 'No custom coding overheads required', 'Continuous bidirectional data syncing']
  },
  {
    id: 'ind-5',
    name: 'Healthcare & Wellness',
    slug: 'healthcare',
    accuracy: '99.92%',
    channel: 'SMS Gateway & Secure Web',
    unstructuredPrompt: 'Need to book an allergy consultation slot for my son on Friday afternoon, name is Leo, and check if you accept BlueShield health insurance.',
    extractedEntity: {
      intent: "medical_consult_and_insurance_check",
      entities: {
        patient_name: "Leo",
        relationship: "son",
        consult_reason: "allergy",
        schedule_time: "Friday afternoon",
        insurance_provider: "BlueShield"
      },
      confidence: 0.9992
    },
    recommendedAgent: 'GrowthCore Health Assistant V1',
    benefits: ['HIPAA compliant end-to-end encryption', 'Bidirectional scheduling sync', 'Automated coverage pre-screening']
  },
  {
    id: 'ind-6',
    name: 'Legal & Consulting Services',
    slug: 'legal',
    accuracy: '99.81%',
    channel: 'Secure Client Hub & Email',
    unstructuredPrompt: 'Need to sign a NDA for a corporate partnership by Thursday. Can your agent issue an automated template for a tech firm?',
    extractedEntity: {
      intent: "legal_template_generation",
      entities: {
        document_type: "NDA",
        purpose: "corporate partnership",
        target_deadline: "Thursday",
        organization_type: "tech firm"
      },
      confidence: 0.9981
    },
    recommendedAgent: 'GrowthCore DocuEngine V3',
    benefits: ['Automated template generation', 'Secure e-signature handoff', 'Full audit trails logging']
  }
];

export const InteractiveExplorer: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isRotating, setIsRotating] = useState<boolean>(false);

  const selectedNode = INDUSTRIES[selectedIndex];

  // Rotate dial to selected index
  const selectIndustry = (idx: number) => {
    if (idx === selectedIndex) return;
    setIsRotating(true);
    setSelectedIndex(idx);
    setTimeout(() => {
      setIsRotating(false);
    }, 400);
  };

  const handleNext = () => {
    selectIndustry((selectedIndex + 1) % INDUSTRIES.length);
  };

  const handlePrev = () => {
    selectIndustry((selectedIndex - 1 + INDUSTRIES.length) % INDUSTRIES.length);
  };

  return (
    <section id="interactive-explorer" className="py-24 relative overflow-hidden bg-[#06090F] border-t border-b border-obsidian-border">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-electric-blue animate-spin [animation-duration:6s]" /> Multi-Industry Adaptation Engine
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase">
            Interactive Rotary Control
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Click segments of our Obsidian Rotary Dial to preview how the cognitive matching model parses unstructured, conversational requests into structured CRM entities with extreme precision.
          </p>
        </div>

        {/* Dynamic Interactive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#080C14]/40 p-6 sm:p-10 rounded-3xl border border-obsidian-border backdrop-blur-md">

          {/* LEFT COLUMN: THE ROTARY WHEEL DIAL */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8">
            <div className="relative w-80 h-80 flex items-center justify-center">

              {/* Spinning decorative ring */}
              <div className="absolute inset-0 border border-dashed border-electric-blue/10 rounded-full animate-spin [animation-duration:60s]" />

              {/* The Rotary Control Body */}
              <div className="absolute inset-4 rounded-full bg-[#06090F] border-4 border-[#0F1626] shadow-[0_0_40px_rgba(0,240,255,0.03)] flex items-center justify-center relative">

                {/* Center Core Display Knob */}
                <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-[#080D1A] to-[#121A2E] border border-electric-blue/30 flex flex-col items-center justify-center text-center p-4 z-20 shadow-[inset_0_4px_12px_rgba(0,240,255,0.15)] select-none">
                  <span className="text-[9px] uppercase tracking-widest text-gray-400 font-extrabold">Active Sector</span>
                  <p className="text-xs font-black text-white uppercase tracking-wider mt-1 truncate max-w-[130px]" title={selectedNode.name}>
                    {selectedNode.name.split(' ')[0]}
                  </p>

                  {/* Matching accuracy indicator */}
                  <div className="flex items-center gap-1 mt-2.5 bg-electric-blue/10 px-2.5 py-1 rounded-full border border-electric-blue/20">
                    <Zap className="w-2.5 h-2.5 text-electric-blue animate-bounce" />
                    <span className="text-[9px] text-electric-blue font-extrabold tracking-widest">{selectedNode.accuracy}</span>
                  </div>
                </div>

                {/* Rotating Segment Knobs orbiting the Center Display */}
                {INDUSTRIES.map((node, idx) => {
                  // Calculate coordinates for 6 industries around a circle (radius approx 110px)
                  const angle = (idx * (360 / INDUSTRIES.length) - 90) * (Math.PI / 180);
                  const x = Math.round(110 * Math.cos(angle));
                  const y = Math.round(110 * Math.sin(angle));
                  const isActive = idx === selectedIndex;

                  return (
                    <button
                      key={node.id}
                      onClick={() => selectIndustry(idx)}
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                      className={`absolute w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 z-30 cursor-pointer ${
                        isActive
                          ? 'bg-electric-blue border-electric-blue text-black scale-115 shadow-[0_0_15px_rgba(0,240,255,0.5)]'
                          : 'bg-[#080C14] border-obsidian-border text-gray-400 hover:text-white hover:border-electric-blue/40 hover:scale-105'
                      }`}
                      title={node.name}
                    >
                      <span className="text-[10px] font-black font-mono">0{idx + 1}</span>
                    </button>
                  );
                })}

                {/* Direct Angle Rotation indicator needle (rendered via dynamic rotational style) */}
                <div
                  style={{ transform: `rotate(${selectedIndex * (360 / INDUSTRIES.length)}deg)` }}
                  className="absolute inset-0 pointer-events-none transition-transform duration-500 ease-out z-10"
                >
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-electric-blue shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
                </div>
              </div>
            </div>

            {/* Quick manual triggers */}
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-lg bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-gray-400 hover:text-white transition-all text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                Prev Sector
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-lg bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-gray-400 hover:text-white transition-all text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                Next Sector <RotateCw className="w-3.5 h-3.5 text-electric-blue animate-spin [animation-duration:12s]" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: DETAIL VISUALIZER NODE */}
          <div className="lg:col-span-7 space-y-6">

            {/* Industry Bio Card */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-black text-electric-blue tracking-widest bg-electric-blue/10 px-2.5 py-1 rounded border border-electric-blue/20">
                  Sector 0{selectedIndex + 1} Selected
                </span>
                <span className="text-xs text-gray-500 font-medium">Channel Delivery: {selectedNode.channel}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                {selectedNode.name}
              </h3>
            </div>

            {/* Section A: Unstructured Client Prompt Ingest */}
            <div className="glass-panel p-5 rounded-2xl border border-obsidian-border/80 bg-obsidian/30 relative space-y-3">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-gray-500">
                <span>Unstructured Raw Message Ingest</span>
                <span className="text-amber-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  Noisy Input Parameters
                </span>
              </div>
              <p className="text-xs italic text-gray-300 leading-relaxed bg-[#06090F] p-3 rounded-lg border border-obsidian-border font-mono">
                "{selectedNode.unstructuredPrompt}"
              </p>
            </div>

            {/* Section B: Extracted Structured CRM Entity Schema */}
            <div className="glass-panel p-5 rounded-2xl border border-electric-blue/15 bg-obsidian/30 space-y-3">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-gray-500">
                <span className="text-electric-blue">Parsed JSON Entity Output</span>
                <span className="text-emerald-400 flex items-center gap-1 font-mono">
                  Accuracy: {selectedNode.accuracy}
                </span>
              </div>

              <pre className="text-[11px] leading-relaxed text-gray-300 bg-[#06090F] p-4 rounded-lg border border-[#0F1626] font-mono overflow-x-auto max-h-40 overflow-y-auto">
                {JSON.stringify(selectedNode.extractedEntity, null, 2)}
              </pre>
            </div>

            {/* Section C: Target Recommended Agent Workforce Node */}
            <div className="p-4 bg-gradient-to-r from-electric-blue/5 to-indigo-500/5 rounded-2xl border border-electric-blue/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold text-gray-500">Provisioned Agent Solution</span>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-electric-blue" />
                  {selectedNode.recommendedAgent}
                </p>
              </div>

              <div className="space-y-1.5 text-xs text-left shrink-0">
                {selectedNode.benefits.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-1.5 text-[10px] text-gray-400">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
