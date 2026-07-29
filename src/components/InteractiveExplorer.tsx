import React, { useState } from 'react';
import { Sliders, Cpu, Activity, Check, Search, Sparkles, Compass } from 'lucide-react';

interface IndustryData {
  id: string;
  name: string;
  agentNode: string;
  slaTime: string;
  boost: string;
  accuracy: string;
  keywords: string[];
  description: string;
  dialAngle: number; // angle in degrees for the rotary representation
}

const INDUSTRIES: IndustryData[] = [
  {
    id: 'saas',
    name: 'SaaS & Technology',
    agentNode: 'B2B SaaS Onboarding Concierge',
    slaTime: '0.4 seconds',
    boost: '3.6x Conversion Uplift',
    accuracy: '99.98%',
    keywords: ['software', 'saas', 'app', 'developer', 'cloud', 'hosting', 'b2b', 'product', 'analytics', 'cybersecurity'],
    description: 'High-speed automated API onboarding, subscription SLA walkthroughs, and instant integration mapping.',
    dialAngle: 0,
  },
  {
    id: 'realestate',
    name: 'Real Estate & Property',
    agentNode: 'Real Estate Broker Node',
    slaTime: '0.6 seconds',
    boost: '4.8x Lead Capture Boost',
    accuracy: '99.96%',
    keywords: ['property', 'broker', 'apartment', 'house', 'land', 'mortgage', 'renting', 'leasing', 'villa', 'condo', 'realtor'],
    description: 'Pre-qualifying high-intent home buyers, setting calendar tours, and handling complex multi-listing database queries.',
    dialAngle: 72,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    agentNode: 'Cart Recovery Conversion Node',
    slaTime: '1.1 seconds',
    boost: '5.2x Recovery Multiplier',
    accuracy: '99.92%',
    keywords: ['store', 'shop', 'ecommerce', 'cart', 'checkout', 'product', 'clothing', 'retail', 'shipping', 'order', 'coupon'],
    description: 'Automating abandon-cart retrieval, answering product sizing specifications, and issuing localized shipping estimates.',
    dialAngle: 144,
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Wellness',
    agentNode: 'Clinic Patient Booking Assistant',
    slaTime: '0.8 seconds',
    boost: '4.1x Booking Frequency',
    accuracy: '99.95%',
    keywords: ['clinic', 'dentist', 'doctor', 'medical', 'hospital', 'therapy', 'health', 'wellness', 'physio', 'patient'],
    description: 'Scheduling sensitive clinical appointments, HIPAA-compliant patient intake routing, and automatic reminder dispatches.',
    dialAngle: 216,
  },
  {
    id: 'services',
    name: 'Professional Services',
    agentNode: 'Legal & Agency Intake Scheduler',
    slaTime: '0.9 seconds',
    boost: '3.9x Retention Premium',
    accuracy: '99.93%',
    keywords: ['agency', 'lawyer', 'consultant', 'coaching', 'legal', 'finance', 'accounting', 'marketing', 'advisory'],
    description: 'Managing complex high-ticket service briefs, automating client retainer setups, and initial consultation bookings.',
    dialAngle: 288,
  },
];

export const InteractiveExplorer: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [matchedMessage, setMatchedMessage] = useState<string | null>(null);
  const [rotationDegrees, setRotationDegrees] = useState(0);

  const current = INDUSTRIES[selectedIdx];

  // Rotate to specific index
  const selectIndustry = (idx: number) => {
    setSelectedIdx(idx);
    setRotationDegrees(-INDUSTRIES[idx].dialAngle);
  };

  // Fuzzy matching keyword search
  const handleFuzzySearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setMatchedMessage(null);
      return;
    }

    const q = query.toLowerCase().trim();

    // Check direct matching or keywords
    let bestMatchIdx = -1;
    let bestScore = 0;

    INDUSTRIES.forEach((ind, index) => {
      let score = 0;
      if (ind.name.toLowerCase().includes(q)) {
        score += 10;
      }
      ind.keywords.forEach(keyword => {
        if (keyword.includes(q) || q.includes(keyword)) {
          score += 5;
        }
      });

      if (score > bestScore) {
        bestScore = score;
        bestMatchIdx = index;
      }
    });

    if (bestMatchIdx !== -1) {
      selectIndustry(bestMatchIdx);
      setMatchedMessage(`Matched niche "${query}" to our ${INDUSTRIES[bestMatchIdx].name} agent framework!`);
    } else {
      // Fallback matching
      setMatchedMessage('Niche not directly categorized. Routing to general Professional Services model.');
      selectIndustry(4); // Default to professional services
    }
  };

  const handleNext = () => {
    const nextIdx = (selectedIdx + 1) % INDUSTRIES.length;
    selectIndustry(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (selectedIdx - 1 + INDUSTRIES.length) % INDUSTRIES.length;
    selectIndustry(prevIdx);
  };

  return (
    <div className="glass-panel p-8 rounded-2xl border border-electric-blue/20 bg-[#080C14]/90 space-y-8 relative overflow-hidden">

      {/* Background radial soft light */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-electric-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      {/* Header with slogan & micro-caps */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-obsidian-border/50 pb-5">
        <div className="space-y-1">
          <span className="text-[10px] bg-electric-blue/10 text-electric-blue px-2.5 py-1 rounded font-bold uppercase tracking-widest border border-electric-blue/20">
            Automated Matching Node
          </span>
          <h2 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
            <Compass className="w-5 h-5 text-electric-blue" /> Multi-Industry Rotary Explorer
          </h2>
          <p className="text-xs text-gray-400">
            Rotate the premium obsidian dial to verify custom agent performance profiles per industrial sector.
          </p>
        </div>

        {/* Niche Fuzzy Matching Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleFuzzySearch(e.target.value)}
            placeholder="Type your niche (e.g. dentist, realtor, shop)..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#06090F] border border-obsidian-border rounded-lg text-xs focus:outline-none focus:border-electric-blue text-white"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setMatchedMessage(null);
                selectIndustry(0);
              }}
              className="absolute right-3 top-3 text-[10px] text-gray-500 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Matching Notification Toast */}
      {matchedMessage && (
        <div className="p-3 bg-electric-blue/5 border border-electric-blue/30 rounded-lg text-[11px] text-electric-blue flex items-center gap-2 animate-fade-in font-semibold">
          <Sparkles className="w-4 h-4 shrink-0 animate-spin" />
          {matchedMessage}
        </div>
      )}

      {/* Main Interactive Rotary Dial Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">

        {/* ROTARY ROTATOR (Left Column) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-6">
          <div className="relative w-64 h-64 flex items-center justify-center">

            {/* Outer dotted orbital ring */}
            <div className="absolute inset-0 border-2 border-dashed border-obsidian-border rounded-full animate-spin [animation-duration:120s]" />

            {/* Outer glowing border indicator */}
            <div className="absolute inset-2 border border-electric-blue/15 rounded-full" />

            {/* ROTATING ROTARY COMPASS DIAL */}
            <div
              className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#06090F] to-[#131B2E] border-2 border-obsidian-border shadow-[0_0_30px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-700 ease-out cursor-pointer group"
              style={{ transform: `rotate(${rotationDegrees}deg)` }}
            >
              {/* Center point */}
              <div className="w-16 h-16 rounded-full bg-black border border-electric-blue/40 flex items-center justify-center shadow-[inset_0_2px_10px_rgba(0,240,255,0.1)] z-20">
                <Sliders className="w-5 h-5 text-electric-blue group-hover:scale-110 transition-transform" />
              </div>

              {/* Rotary Pointer Needle */}
              <div className="absolute top-0 w-1.5 h-10 bg-gradient-to-b from-electric-blue to-transparent rounded-full transform -translate-y-1" />

              {/* Angle Markers/Tics */}
              {INDUSTRIES.map((ind, index) => (
                <div
                  key={ind.id}
                  className="absolute"
                  style={{
                    transform: `rotate(${ind.dialAngle}deg) translateY(-80px)`,
                  }}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${index === selectedIdx ? 'bg-electric-blue scale-150 shadow-[0_0_8px_#00F0FF]' : 'bg-gray-600'}`} />
                </div>
              ))}
            </div>

            {/* Direct Selection Dots around the dial */}
            {INDUSTRIES.map((ind, index) => {
              // Position around the circle
              const angleRad = (ind.dialAngle - 90) * (Math.PI / 180);
              const radius = 114; // px
              const x = Math.cos(angleRad) * radius;
              const y = Math.sin(angleRad) * radius;

              return (
                <button
                  key={ind.id}
                  onClick={() => selectIndustry(index)}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black transition-all border ${
                    index === selectedIdx
                      ? 'bg-electric-blue border-electric-blue text-black shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                      : 'bg-[#0E131F]/90 border-obsidian-border text-gray-400 hover:text-white hover:border-electric-blue/30'
                  }`}
                  title={ind.name}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {/* Quick manual control arrows */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handlePrev}
              className="px-3.5 py-1.5 bg-obsidian-light hover:bg-[#0E131F] border border-obsidian-border rounded text-xs font-bold text-gray-300 hover:text-white transition-all uppercase"
            >
              ◄ Prev Sector
            </button>
            <button
              onClick={handleNext}
              className="px-3.5 py-1.5 bg-obsidian-light hover:bg-[#0E131F] border border-obsidian-border rounded text-xs font-bold text-gray-300 hover:text-white transition-all uppercase"
            >
              Next Sector ►
            </button>
          </div>
        </div>

        {/* PROFILE INFORMATION DISPLAY (Right Column) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] text-electric-blue font-extrabold uppercase tracking-widest block">Sector Profile {selectedIdx + 1}/{INDUSTRIES.length}</span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">{current.name}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{current.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Recommended Agent Node */}
            <div className="p-4 bg-obsidian/60 border border-obsidian-border rounded-xl space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Recommended Agent Node</span>
              <p className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-electric-blue" /> {current.agentNode}
              </p>
            </div>

            {/* SLA Response Guarantee */}
            <div className="p-4 bg-obsidian/60 border border-obsidian-border rounded-xl space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">SLA Response Speed</span>
              <p className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400" /> {current.slaTime}
              </p>
            </div>

            {/* Typical Conversion Boost */}
            <div className="p-4 bg-obsidian/60 border border-obsidian-border rounded-xl space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Observed ROI Multiplier</span>
              <p className="text-xs font-extrabold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> {current.boost}
              </p>
            </div>

            {/* Model Accuracy Level */}
            <div className="p-4 bg-obsidian/60 border border-obsidian-border rounded-xl space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Machine Output Accuracy</span>
              <p className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-electric-blue" /> {current.accuracy} Match
              </p>
            </div>

          </div>

          {/* Matches / Keywords badge list */}
          <div className="space-y-1.5 pt-2">
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Fuzzy Matched Keywords</span>
            <div className="flex flex-wrap gap-1.5">
              {current.keywords.map((kw) => (
                <span
                  key={kw}
                  className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                    searchQuery && kw.includes(searchQuery.toLowerCase())
                      ? 'bg-electric-blue/20 border-electric-blue text-electric-blue animate-pulse'
                      : 'bg-obsidian-light border-obsidian-border/50 text-gray-400'
                  }`}
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
