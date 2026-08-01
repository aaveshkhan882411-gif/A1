import React, { useState } from 'react';
import { Sparkles, Cpu, CheckCircle2, Sliders, Play, TrendingUp, Info, Search } from 'lucide-react';

export interface IndustryPreset {
  id: string;
  name: string;
  accuracy: string;
  conversationsPerMonth: number;
  conversionUplift: string;
  defaultTone: 'professional' | 'casual' | 'assertive';
  description: string;
  features: string[];
}

export const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: 'ecommerce',
    name: 'E-Commerce Retail',
    accuracy: '99.95%',
    conversationsPerMonth: 12500,
    conversionUplift: '45%',
    defaultTone: 'casual',
    description: 'Instant shopping assistance, automatic checkout recovery, delivery tracking updates, and custom product catalog lookup.',
    features: [
      'Abandoned checkout recovery',
      'Dynamic size & color matching guidance',
      'Continuous tracking status updates',
      'Direct Shopify & WooCommerce API integrations'
    ]
  },
  {
    id: 'realestate',
    name: 'Real Estate Brokers',
    accuracy: '99.92%',
    conversationsPerMonth: 3800,
    conversionUplift: '38%',
    defaultTone: 'professional',
    description: '24/7 lead capture, instant property scheduling, interactive neighborhood briefings, and multi-criteria home value calculations.',
    features: [
      'Instant callback schedule system',
      'Interactive home evaluation algorithms',
      'Neighborhood school ratings API lookup',
      'Dual broker CRM lead routing'
    ]
  },
  {
    id: 'legal',
    name: 'Legal Partners & Lawyers',
    accuracy: '99.99%',
    conversationsPerMonth: 1200,
    conversionUplift: '50%',
    defaultTone: 'professional',
    description: 'Ultra-secure client intake screening, automated appointment block booking, and compliance document guidance checks.',
    features: [
      'Strict SOC2 client data isolation',
      'Intake questionnaire pre-screening',
      'Conflict of interest flag routing',
      'Instant Clio CRM billing record generation'
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare Practices',
    accuracy: '99.98%',
    conversationsPerMonth: 4500,
    conversionUplift: '32%',
    defaultTone: 'professional',
    description: 'HIPAA-compliant consultation reminders, non-clinical medical question triage, doctor-profile search, and clinic directions.',
    features: [
      'Encrypted client record isolation',
      'Non-clinical symptoms intake flow',
      'Urgent care location directions routing',
      'Automated check-in instruction dispatches'
    ]
  },
  {
    id: 'saas',
    name: 'SaaS Software Platforms',
    accuracy: '99.96%',
    conversationsPerMonth: 18500,
    conversionUplift: '42%',
    defaultTone: 'assertive',
    description: 'High-speed technical developer sandbox support, continuous API documentation search, and product upgrade billing qualification.',
    features: [
      'Continuous developer key generation guides',
      'Instant billing checkout triggers',
      'Multi-region deployment node advice',
      'Intercom & Zendesk ticket sync pipeline'
    ]
  }
];

export const fuzzyMatchPreset = (query: string): IndustryPreset => {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return INDUSTRY_PRESETS[0];

  let bestMatch = INDUSTRY_PRESETS[0];
  let highestScore = 0;

  for (const preset of INDUSTRY_PRESETS) {
    let score = 0;
    const fields = [preset.name, preset.description, ...preset.features];
    for (const field of fields) {
      if (field.toLowerCase().includes(normalized)) {
        score += 5;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = preset;
    }
  }

  return bestMatch;
};

export const InteractiveExplorer: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [searchVal, setSearchVal] = useState<string>('');
  const [modelTemperature, setModelTemperature] = useState<number>(0.7);

  const selectedPreset = INDUSTRY_PRESETS[selectedIndex];

  // Rotate presets manually
  const handlePresetSelect = (idx: number) => {
    setSelectedIndex(idx);
    setSearchVal('');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    const match = fuzzyMatchPreset(searchVal);
    const idx = INDUSTRY_PRESETS.findIndex(p => p.id === match.id);
    if (idx !== -1) {
      setSelectedIndex(idx);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#06090F] border-t border-b border-obsidian-border" id="interactive-explorer">
      {/* Absolute Glow Backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-electric-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue-600/5 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-electric-blue uppercase tracking-widest bg-electric-blue/10 px-3 py-1 rounded-full border border-electric-blue/20">
            Interactive Agent Configurator
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Configure Your Cognitive Environment
          </h2>
          <p className="text-sm text-gray-400">
            Interact with our premium obsidian rotary control dial to match specific industry workflows and customize model responsiveness settings.
          </p>
        </div>

        {/* Dynamic Interactive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: Premium Rotary Dial Interaction */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8">
            <div className="relative w-80 h-80 flex items-center justify-center">

              {/* Outer decorative SVG Ring */}
              <svg className="absolute w-full h-full animate-spin [animation-duration:80s]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="1" strokeDasharray="4 2" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
              </svg>

              {/* Glowing Halo around Dial */}
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-electric-blue/5 to-indigo-500/5 blur-md" />

              {/* Interactive Rotary Dial (Outer click triggers) */}
              <div className="absolute inset-4 rounded-full border border-obsidian-border/80 bg-[#080C14] flex items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.8)]">

                {/* Dial Center Info Hub */}
                <div className="w-48 h-48 rounded-full bg-[#04060A] border-2 border-electric-blue/30 flex flex-col items-center justify-center p-4 text-center select-none shadow-[inset_0_4px_12px_rgba(0,240,255,0.1)] relative">
                  <Cpu className="w-8 h-8 text-electric-blue mb-1 animate-pulse" />
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Selected Node</span>
                  <span className="text-xs font-extrabold text-white mt-1 truncate max-w-[150px]">{selectedPreset.name}</span>

                  {/* Dynamic Pointer Indicator Line based on selectedIndex */}
                  <div
                    className="absolute w-1 h-14 bg-gradient-to-t from-transparent to-electric-blue origin-bottom bottom-1/2 transition-transform duration-500 ease-out"
                    style={{ transform: `rotate(${selectedIndex * 72}deg)` }}
                  />
                </div>

              </div>

              {/* Circular Industry Preset Buttons positioned around the dial */}
              {INDUSTRY_PRESETS.map((preset, idx) => {
                // Circular layout coordinate offsets using sin & cos
                const angle = (idx * 72 * Math.PI) / 180 - Math.PI / 2;
                const r = 124; // distance from center in px
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                const isActive = idx === selectedIndex;

                return (
                  <button
                    key={preset.id}
                    onClick={() => handlePresetSelect(idx)}
                    className={`absolute w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 z-20 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-tr from-electric-blue to-blue-600 text-black border-electric-blue scale-110 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                        : 'bg-obsidian-light/90 border-obsidian-border text-gray-400 hover:text-white hover:border-electric-blue/40'
                    }`}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    title={preset.name}
                  >
                    <span className="text-xs font-black uppercase">{preset.name.substring(0, 2)}</span>
                  </button>
                );
              })}

            </div>

            {/* Quick Fuzzy Search Filter */}
            <form onSubmit={handleSearch} className="relative w-full max-w-sm">
              <input
                type="text"
                placeholder="Fuzzy match your industry..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-4 pr-10 py-3 bg-[#080C14] border border-obsidian-border rounded-xl text-xs focus:outline-none focus:border-electric-blue text-white"
              />
              <button type="submit" className="absolute right-3 top-3.5 text-gray-500 hover:text-electric-blue transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* RIGHT: Selected Industry Agent Configuration & Parameters Metrics */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-electric-blue/20 bg-gradient-to-b from-[#0E131F]/90 to-transparent space-y-6">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-electric-blue font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-electric-blue" /> Matches Found
                </span>
                <h3 className="text-xl font-black text-white">{selectedPreset.name} Preset Mode</h3>
              </div>

              <div className="flex gap-2">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2.5 py-1 rounded-lg font-bold">
                  SLA {selectedPreset.accuracy}
                </span>
                <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] px-2.5 py-1 rounded-lg font-bold">
                  {selectedPreset.conversationsPerMonth.toLocaleString()} Volume
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              {selectedPreset.description} Each preset loads fully structured workspace rules, ensuring continuous conversion compliance out-of-the-box.
            </p>

            {/* Micro sliders Tuning Parameters */}
            <div className="space-y-4 pt-4 border-t border-obsidian-border/50">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-300 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-electric-blue" />
                  Model Creativity Temperature: <span className="text-white font-mono">{modelTemperature}</span>
                </span>
                <span className="text-[10px] text-gray-500 font-semibold">
                  {modelTemperature <= 0.4 ? 'Strict Logic' : modelTemperature >= 0.8 ? 'Highly Creative' : 'Balanced Dialog'}
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.1"
                value={modelTemperature}
                onChange={(e) => setModelTemperature(parseFloat(e.target.value))}
                className="w-full accent-electric-blue cursor-pointer bg-obsidian-lighter h-1 rounded"
              />
            </div>

            {/* Features Bullet Ledger */}
            <div className="space-y-3 pt-4 border-t border-obsidian-border/50">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Configured Agent Directives</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {selectedPreset.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Return Uplift Forecast Badge */}
            <div className="p-4 bg-obsidian-lighter rounded-xl border border-obsidian-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-electric-blue" />
                <div>
                  <span className="text-gray-500 font-bold uppercase text-[9px] block">Projected Revenue Boost</span>
                  <span className="text-white font-semibold">Autonomous Client Qualification Rate</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-electric-blue">+{selectedPreset.conversionUplift} Conversion Uplift</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
