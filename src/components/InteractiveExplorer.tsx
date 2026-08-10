import React, { useState, useMemo } from 'react';
import { Search, Compass, Sparkles, ShieldCheck, Cpu } from 'lucide-react';

interface Industry {
  id: string;
  name: string;
  angle: number; // degrees for static rotary positioning
  description: string;
  keywords: string[];
  conversionBoost: string;
  slaResponse: string;
}

const INDUSTRIES: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    angle: 0,
    description: 'HIPAA-compliant patient greeting, appointment qualification, and secure EHR sync integrations.',
    keywords: ['health', 'medical', 'patient', 'doctor', 'clinic', 'dental', 'hipaa'],
    conversionBoost: '38%',
    slaResponse: '99.99%'
  },
  {
    id: 'finance',
    name: 'Finance & Wealth',
    angle: 60,
    description: 'Fintech intake qualifiers, wealth advisor scheduling, encrypted database parameters, and SOC2 isolation.',
    keywords: ['finance', 'bank', 'wealth', 'wealth advisor', 'fintech', 'insurance', 'loan'],
    conversionBoost: '42%',
    slaResponse: '99.995%'
  },
  {
    id: 'ecommerce',
    name: 'Retail & E-commerce',
    angle: 120,
    description: 'Cart abandonment concierge, multi-lingual order lookups, and direct SMS promotional campaign sequences.',
    keywords: ['ecommerce', 'shop', 'retail', 'cart', 'order', 'sell', 'store'],
    conversionBoost: '51%',
    slaResponse: '99.98%'
  },
  {
    id: 'realestate',
    name: 'Real Estate & Broker',
    angle: 180,
    description: 'Immediate SMS text outreach, geo-location property qualifiers, and direct booking for property viewings.',
    keywords: ['real estate', 'house', 'home', 'broker', 'agent', 'property', 'apartment'],
    conversionBoost: '46%',
    slaResponse: '99.99%'
  },
  {
    id: 'legal',
    name: 'Legal & Attorney',
    angle: 240,
    description: 'Client intake pre-screening questionnaires, active retainer qualifiers, and double-encrypted case log storage.',
    keywords: ['law', 'legal', 'attorney', 'court', 'case', 'lawyer', 'client'],
    conversionBoost: '35%',
    slaResponse: '99.995%'
  },
  {
    id: 'saas',
    name: 'SaaS & Enterprise Tech',
    angle: 300,
    description: 'Developer sandbox routing, multi-threading API keys issuance, and SLA package upgrades checkout integration.',
    keywords: ['saas', 'software', 'tech', 'api', 'cloud', 'developer', 'startup'],
    conversionBoost: '48%',
    slaResponse: '99.99%'
  }
];

export const InteractiveExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState('saas');

  // Fuzzy match industry based on search term (checks keywords & name)
  const matchedIndustry = useMemo(() => {
    if (!searchTerm.trim()) {
      return INDUSTRIES.find(ind => ind.id === selectedId) || INDUSTRIES[0];
    }
    const cleanTerm = searchTerm.toLowerCase().trim();
    // Try finding direct name match or keyword match
    const found = INDUSTRIES.find(ind =>
      ind.name.toLowerCase().includes(cleanTerm) ||
      ind.keywords.some(kw => kw.includes(cleanTerm))
    );
    if (found) {
      // Auto-focus selected index if matched
      return found;
    }
    // Return custom fallback object if none found
    return {
      id: 'custom',
      name: 'Custom Enterprise Request',
      angle: 0,
      description: 'Your industry has bespoke regulatory guidelines. Deploy custom trained models integrated with your legacy CRM APIs.',
      keywords: [],
      conversionBoost: '45%+',
      slaResponse: '99.99%'
    };
  }, [searchTerm, selectedId]);

  // Handle manual dot clicking
  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchTerm(''); // clear fuzzy query on manual choice
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-electric-blue/20 bg-gradient-to-br from-[#080C14] to-[#04060A] text-white space-y-8 w-full max-w-xl mx-auto shadow-[0_8px_32px_rgba(0,240,255,0.05)]">

      {/* Search Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-electric-blue animate-pulse" />
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-white">Rotary Industry Navigator</h3>
        </div>
        <p className="text-[11px] text-gray-400">
          Search your target industry below or rotate the dial to preview custom-tuned cognitive agents.
        </p>

        {/* Search input with search icon */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type 'health', 'finance', 'house', 'saas'..."
            className="w-full bg-[#06090F] border border-obsidian-border rounded-lg pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
          />
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
        </div>
      </div>

      {/* Rotary Interface Visualizer */}
      <div className="relative h-64 w-full flex items-center justify-center border-y border-obsidian-border/40 py-4 overflow-hidden">

        {/* Rotary Dial Ring */}
        <div className="absolute w-44 h-44 rounded-full border border-dashed border-electric-blue/25 flex items-center justify-center">
          {/* Inner core display */}
          <div className="w-24 h-24 rounded-full bg-[#06090F] border border-electric-blue/40 flex flex-col items-center justify-center p-3 text-center neon-box-glow">
            <Cpu className="w-5 h-5 text-electric-blue mb-1" />
            <span className="text-[8px] uppercase tracking-widest font-black text-gray-400">GrowthCore</span>
            <span className="text-[9px] text-white font-extrabold truncate w-full">{matchedIndustry.name}</span>
          </div>
        </div>

        {/* Industry static circular dots using exact absolute geometry */}
        {INDUSTRIES.map((ind) => {
          // Convert angle from degrees to radians for positioning
          const rad = (ind.angle * Math.PI) / 180;
          // Radius of placement on dial (approx 80px to stay beautifully separated)
          const radius = 80;
          const x = radius * Math.cos(rad);
          const y = radius * Math.sin(rad);

          const isActive = matchedIndustry.id === ind.id;

          return (
            <button
              key={ind.id}
              onClick={() => handleSelect(ind.id)}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              className="absolute w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer group"
              title={ind.name}
            >
              {/* Outer pulsing ring for active item */}
              {isActive && (
                <span className="absolute inset-0 rounded-full bg-electric-blue/30 border border-electric-blue animate-ping" />
              )}
              {/* Core circular indicator */}
              <span className={`w-3.5 h-3.5 rounded-full border transition-all ${
                isActive
                  ? 'bg-electric-blue border-white'
                  : 'bg-obsidian border-electric-blue/40 group-hover:border-electric-blue'
              }`} />

              {/* Subtle small label below/above depending on angle */}
              <span className="absolute whitespace-nowrap text-[8px] text-gray-400 uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mt-7 bg-black/80 px-1.5 py-0.5 rounded border border-obsidian-border z-20">
                {ind.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Target Industry Specifications Card */}
      <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border space-y-4 text-xs">
        <div className="flex justify-between items-start gap-4">
          <div>
            <span className="text-[9px] text-electric-blue font-black tracking-widest uppercase block mb-1">TUNED COGNITIVE PROFILE</span>
            <h4 className="font-extrabold text-white">{matchedIndustry.name}</h4>
          </div>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded font-bold shrink-0">
            +{matchedIndustry.conversionBoost} Leads Boost
          </span>
        </div>

        <p className="text-gray-400 text-[11px] leading-relaxed">
          {matchedIndustry.description}
        </p>

        {/* Security / SLA badges */}
        <div className="flex items-center gap-4 pt-3 border-t border-obsidian-border/50 text-[10px] text-gray-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-electric-blue" />
            SLA: {matchedIndustry.slaResponse}
          </span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            100% Conversions Tracked
          </span>
        </div>
      </div>

    </div>
  );
};
