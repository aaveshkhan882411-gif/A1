import React, { useState } from 'react';
import { Search, RotateCw, Sparkles, Cpu, TrendingUp, ShieldCheck } from 'lucide-react';

interface IndustryAgent {
  id: string;
  industry: string;
  agentName: string;
  speed: string;
  roi: string;
  integration: string;
  matchKeys: string[];
  description: string;
  workflow: string[];
}

const INDUSTRY_AGENTS: IndustryAgent[] = [
  {
    id: 'real-estate',
    industry: 'Luxury Real Estate',
    agentName: 'PrestigeProp Broker Agent',
    speed: '0.8s Response',
    roi: '14.2x ROI',
    integration: 'HubSpot Real Estate CRM',
    matchKeys: ['realestate', 'property', 'home', 'villa', 'mansion', 'house', 'rental', 'broker', 'agent'],
    description: 'Automates VIP property inquiries, dynamically filters budget profiles above $2.5M, and seamlessly schedules private villa tours directly onto agent calendars.',
    workflow: [
      'Inquiry Capture (WhatsApp/Web)',
      'Budget Qualification ($2.5M+)',
      'Private Villa Tour Auto-Booking',
      'HubSpot Lead Logging'
    ]
  },
  {
    id: 'healthcare',
    industry: 'Healthcare & Specialty Clinics',
    agentName: 'MedClinic Concierge Agent',
    speed: '1.1s Response',
    roi: '9.5x ROI',
    integration: 'Epic / EHR Secure Node Webhook',
    matchKeys: ['medical', 'doctor', 'clinic', 'healthcare', 'patient', 'booking', 'hospital', 'dental', 'care'],
    description: 'Handles HIPAA-compliant triage inquiries, books urgent clinical consultations, and synchronizes health questionnaires securely with electronic record systems.',
    workflow: [
      'Triage Ingestion (SMS/Voice)',
      'Symptom & Urgency Check',
      'EPIC EHR Slot Matcher',
      'SMS Pre-Appointment Confirmation'
    ]
  },
  {
    id: 'ecommerce',
    industry: 'High-Ticket E-commerce',
    agentName: 'LuxCommerce Checkout Agent',
    speed: '0.6s Response',
    roi: '18.4x ROI',
    integration: 'Shopify Plus / Stripe Enterprise API',
    matchKeys: ['shop', 'store', 'checkout', 'buy', 'product', 'price', 'retail', 'clothing', 'jewelry', 'cart'],
    description: 'Intercepts abandoned high-value carts in real time, answers precise product specifications, and offers targeted clienteling incentives to close orders.',
    workflow: [
      'Cart Abandonment Alert',
      'Product Specification Dialog',
      'VIP Checkout Incentive Dispatch',
      'Stripe Invoice Provisioning'
    ]
  },
  {
    id: 'legal',
    industry: 'Legal & Consulting Practices',
    agentName: 'JurisCore Consult Agent',
    speed: '1.3s Response',
    roi: '11.1x ROI',
    integration: 'Clio / Legal Practice CRM',
    matchKeys: ['legal', 'lawyer', 'attorney', 'law', 'counsel', 'firm', 'brief', 'court', 'case', 'advisory'],
    description: 'Screens prospective litigation and advisory cases, conducts automated conflict-of-interest checks, and locks in high-billable introductory briefings.',
    workflow: [
      'Inquiry & Case Type Screen',
      'Conflict-of-Interest Filter',
      'Retainer Estimate Output',
      'Clio Calendar Briefing Lock'
    ]
  },
  {
    id: 'automotive',
    industry: 'Automotive Dealerships',
    agentName: 'AutoDrive Sales Agent',
    speed: '0.9s Response',
    roi: '13.6x ROI',
    integration: 'VinSolutions Automotive CRM',
    matchKeys: ['car', 'vehicle', 'auto', 'dealer', 'drive', 'tesla', 'luxury', 'leasing', 'transport', 'dealership'],
    description: 'Provides real-time luxury vehicle customization configurations, qualifies trade-in variables, and registers test drives directly on the dealership\'s floor team calendar.',
    workflow: [
      'Model Spec Finder',
      'Trade-In Appraisal Estimate',
      'Live Test Drive Scheduler',
      'VinSolutions Lead Handoff'
    ]
  }
];

export const InteractiveExplorer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFuzzyMatched, setIsFuzzyMatched] = useState(false);

  const selectedAgent = INDUSTRY_AGENTS[currentIndex];

  // Rotate dial manually clockwise
  const handleRotate = () => {
    const nextIndex = (currentIndex + 1) % INDUSTRY_AGENTS.length;
    setCurrentIndex(nextIndex);
    setIsFuzzyMatched(false);
  };

  // Select industry directly from dial buttons
  const handleSelectIndex = (index: number) => {
    setCurrentIndex(index);
    setIsFuzzyMatched(false);
  };

  // Perform fuzzy matching based on user typing
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (!val.trim()) {
      setIsFuzzyMatched(false);
      return;
    }

    const query = val.toLowerCase().replace(/[^a-z0-9]/g, '');
    let bestMatchIndex = -1;

    for (let i = 0; i < INDUSTRY_AGENTS.length; i++) {
      const agent = INDUSTRY_AGENTS[i];
      const matchInTitle = agent.industry.toLowerCase().includes(query) || agent.agentName.toLowerCase().includes(query);
      const matchInKeys = agent.matchKeys.some(k => query.includes(k) || k.includes(query));

      if (matchInTitle || matchInKeys) {
        bestMatchIndex = i;
        break;
      }
    }

    if (bestMatchIndex !== -1) {
      setCurrentIndex(bestMatchIndex);
      setIsFuzzyMatched(true);
    } else {
      setIsFuzzyMatched(false);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#06090F] to-[#04060A] border-t border-b border-obsidian-border/50">

      {/* Decorative Glow elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-electric-blue" />
            Interactive Agent Navigator
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
            Multi-Industry Rotary Matching Engine
          </h2>
          <p className="text-sm text-gray-400">
            Type your industry or rotate our high-performance rotary selector to view custom cognitive agent blueprints configured for your operations.
          </p>
        </div>

        {/* Search / Fuzzy Match Box */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="w-4.5 h-4.5 text-gray-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Type: 'villa', 'doctor', 'shop', 'car', 'law'..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#080C14] border border-electric-blue/20 focus:border-electric-blue rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none transition-all shadow-[0_0_15px_rgba(0,240,255,0.02)]"
            />
            {isFuzzyMatched && (
              <span className="absolute right-3 top-3 bg-electric-blue/15 text-electric-blue text-[9px] px-2 py-1 rounded border border-electric-blue/25 uppercase font-bold animate-pulse">
                Auto-Matched
              </span>
            )}
          </div>
          <p className="text-[10px] text-gray-500 text-center mt-2 font-medium">
            Fuzzy searches match synonyms, industries, or targeted CRM integrations automatically.
          </p>
        </div>

        {/* Main Interactive Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: Rotary Selector Control */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">

            {/* The circular interface wrapper */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-obsidian-border flex items-center justify-center bg-gradient-to-b from-[#080C14] to-transparent shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]">

              {/* Decorative slow-spinning dashed background ring */}
              <div className="absolute inset-4 rounded-full border border-dashed border-electric-blue/15 animate-spin [animation-duration:35s]" />

              {/* Static dots ring - active dot glows in perfect physical position */}
              <div className="absolute inset-4 rounded-full">
                {INDUSTRY_AGENTS.map((item, idx) => {
                  const angleRad = (idx * 2 * Math.PI) / 5 - Math.PI / 2;
                  const radiusPercent = 50; // Radius as a percentage
                  const x = 50 + radiusPercent * Math.cos(angleRad);
                  const y = 50 + radiusPercent * Math.sin(angleRad);
                  const isActive = idx === currentIndex;

                  return (
                    <div
                      key={item.id}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className={`w-4 h-4 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-electric-blue scale-125 shadow-[0_0_15px_#00F0FF]'
                          : 'bg-obsidian-border border border-white/10'
                      }`} />
                    </div>
                  );
                })}
              </div>

              {/* Inner Dial Center Trigger */}
              <button
                onClick={handleRotate}
                className="relative w-40 h-40 rounded-full bg-obsidian-light border-2 border-[#1F2A45] hover:border-electric-blue hover:scale-103 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all flex flex-col items-center justify-center p-4 text-center cursor-pointer group z-10"
              >
                <RotateCw className="w-5 h-5 text-electric-blue mb-2 group-hover:rotate-180 transition-transform duration-500" />
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Trigger</span>
                <span className="text-xs text-white font-black uppercase tracking-tight mt-1">Rotate Dial</span>
              </button>

              {/* Outside Labels orbiting in perfect alignment with static dots */}
              {INDUSTRY_AGENTS.map((item, idx) => {
                const angleRad = (idx * 2 * Math.PI) / 5 - Math.PI / 2;
                // Place labels just outside the circle
                const x = 50 + 64 * Math.cos(angleRad);
                const y = 50 + 64 * Math.sin(angleRad);
                const isActive = idx === currentIndex;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectIndex(idx)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md text-[9px] font-extrabold uppercase border tracking-widest transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-electric-blue/15 border-electric-blue text-electric-blue shadow-[0_0_12px_rgba(0,240,255,0.15)] font-black'
                        : 'bg-[#06090F]/90 border-obsidian-border text-gray-500 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {item.industry.split(' ')[0]}
                  </button>
                );
              })}

            </div>

            <p className="text-[10px] text-gray-500 mt-6 italic flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-electric-blue" />
              Symmetric Rotary matches validated by local API models
            </p>

          </div>

          {/* RIGHT: Selected Industry Details */}
          <div className="lg:col-span-7 space-y-6">

            {/* Title Block */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-electric-blue font-bold uppercase tracking-wider bg-electric-blue/15 px-2.5 py-1 rounded">
                  {selectedAgent.industry}
                </span>
                <span className="text-xs text-gray-400 font-medium">Auto-Tuning Active</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                {selectedAgent.agentName}
              </h3>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-2xl">
              {selectedAgent.description}
            </p>

            {/* Micro Parameters */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3.5 bg-[#080C14] border border-obsidian-border rounded-xl">
                <span className="text-[9px] text-gray-500 uppercase font-black block">Latency Target</span>
                <span className="text-xs text-white font-extrabold flex items-center gap-1.5 mt-1">
                  <Cpu className="w-3.5 h-3.5 text-electric-blue" />
                  {selectedAgent.speed}
                </span>
              </div>

              <div className="p-3.5 bg-[#080C14] border border-obsidian-border rounded-xl">
                <span className="text-[9px] text-gray-500 uppercase font-black block">Projected Return</span>
                <span className="text-xs text-emerald-400 font-extrabold flex items-center gap-1.5 mt-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  {selectedAgent.roi}
                </span>
              </div>

              <div className="p-3.5 bg-[#080C14] border border-obsidian-border rounded-xl">
                <span className="text-[9px] text-gray-500 uppercase font-black block">Primary CRM Node</span>
                <span className="text-[10px] text-white font-bold truncate block mt-1.5">
                  {selectedAgent.integration.split(' ')[0]} Integration
                </span>
              </div>
            </div>

            {/* Workflow Diagram */}
            <div className="p-5 bg-gradient-to-b from-[#080C14] to-[#05080E] border border-obsidian-border rounded-xl space-y-3.5">
              <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest block">
                Qualified Orchestration Workflow
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-[10px] font-bold text-gray-400">
                {selectedAgent.workflow.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-obsidian-light/50 rounded border border-obsidian-border/50 flex flex-col justify-between items-start space-y-2 group relative hover:border-electric-blue/30 transition-colors"
                  >
                    <span className="text-electric-blue text-[9px]">STEP 0{idx + 1}</span>
                    <span className="text-white leading-snug">{step}</span>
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
