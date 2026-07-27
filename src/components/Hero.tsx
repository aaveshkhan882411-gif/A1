import React, { useState } from 'react';
import { Cpu, Shield, Bot, Calendar, Sparkles, TrendingUp, DollarSign, Activity, Search, RefreshCw, Layers } from 'lucide-react';

interface HeroProps {
  onNavigate: (path: string) => void;
}

interface BusinessSolution {
  title: string;
  agent: string;
  benefit: string;
  plan: string;
}

const SOLUTIONS_DATA: Record<string, BusinessSolution> = {
  healthcare: {
    title: 'HIPAA-Secure Medical Intake Concierge',
    agent: 'Clinical Core Titan (SLA: 99.99%)',
    benefit: 'Automatically book clinical checkups and pre-qualify emergency levels inside 10 seconds.',
    plan: 'Premium Plan ($2,500/mo)',
  },
  ecommerce: {
    title: 'High-Speed Cart Recovery Agent',
    agent: 'Revenue Flow Titan (SLA: 99.997%)',
    benefit: 'Qualify and resolve cart drop leakage with high-intent SMS/WhatsApp callback hooks.',
    plan: 'Standard Plan ($1,500/mo)',
  },
  realestate: {
    title: '24/7 VIP Showing Scheduler',
    agent: 'Atelier Premium Concierge',
    benefit: 'Bidirectionally sync with broker calendars to capture luxury budgets above $25k.',
    plan: 'Premium Plan ($2,500/mo)',
  },
  logistics: {
    title: 'Global Supply-Chain Dispatch Agent',
    agent: 'NeoTokyo Fleet Controller',
    benefit: 'Real-time multi-lingual tracking updates via voice and messaging API endpoints.',
    plan: 'Enterprise Plan ($25,000/yr)',
  }
};

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('healthcare');
  const [showResult, setShowResult] = useState<boolean>(true);

  // Search filter matching
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase();
    if (query.includes('health') || query.includes('doc') || query.includes('med')) {
      setActiveCategory('healthcare');
    } else if (query.includes('shop') || query.includes('cart') || query.includes('buy') || query.includes('ecom')) {
      setActiveCategory('ecommerce');
    } else if (query.includes('house') || query.includes('home') || query.includes('real')) {
      setActiveCategory('realestate');
    } else if (query.includes('ship') || query.includes('truck') || query.includes('log')) {
      setActiveCategory('logistics');
    } else {
      // Default / fallback
      setActiveCategory('ecommerce');
    }
    setShowResult(true);

    // Smooth scroll to the interactive-explorer section
    const el = document.getElementById('interactive-explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const categories = [
    { key: 'healthcare', label: 'Healthcare & Wellness', icon: Shield },
    { key: 'ecommerce', label: 'E-Commerce Retail', icon: Cpu },
    { key: 'realestate', label: 'Luxury Real Estate', icon: Sparkles },
    { key: 'logistics', label: 'Logistics Operations', icon: Layers },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden">

      {/* Absolute Glow Layers */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-electric-blue/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-12 left-10 w-40 h-40 rounded-full bg-blue-600/5 blur-[90px] pointer-events-none" />

      {/* Decorative Interactive Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

        {/* Hero Left Content Section */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider animate-pulse mx-auto lg:mx-0">
            <Sparkles className="w-3.5 h-3.5 text-electric-blue" />
            Empowering Enterprise Scale Automation
          </div>

          {/* Slogan & Slogan Tag */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Deploy Next-Gen{' '}
            <span className="bg-gradient-to-r from-electric-blue via-indigo-400 to-white bg-clip-text text-transparent">
              AI Cognitive Workforce
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Never Miss a Lead. Every Customer. Every Time. Autonomous voice, messaging, and email agents built on private enterprise architecture.
          </p>

          {/* INTERACTIVE BUSINESS SEARCH BAR */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto lg:mx-0 relative flex items-center bg-[#080C14] border border-obsidian-border rounded-xl p-1.5 focus-within:border-electric-blue/60 transition-all">
            <Search className="w-4 h-4 text-gray-500 ml-3" />
            <input
              type="text"
              placeholder="Search your industry (e.g. Healthcare, Retail...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 text-xs px-3 focus:ring-0 text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-electric-blue text-black font-extrabold text-xs uppercase rounded-lg hover:scale-103 transition-all shrink-0"
            >
              Configure Agent
            </button>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => onNavigate('/pricing')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold rounded-lg hover:scale-105 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all uppercase tracking-wider text-xs"
            >
              Deploy Workforce Now
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto px-8 py-4 bg-obsidian-lighter hover:bg-obsidian border border-obsidian-border hover:border-electric-blue/50 text-white font-bold rounded-lg transition-all text-xs"
            >
              Book Consultation
            </button>
            <a
              href="#roi-calculator"
              className="text-xs text-gray-400 hover:text-electric-blue font-semibold transition-colors mt-2 sm:mt-0 flex items-center gap-1"
            >
              <TrendingUp className="w-4 h-4 text-electric-blue" />
              Calculate Live ROI
            </a>
          </div>

          {/* Live Trust Statistics Grid */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-obsidian-border max-w-md mx-auto lg:mx-0">
            <div>
              <p className="text-2xl font-extrabold text-white">99.98%</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Agent Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">12M+</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Leads Processed</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">42%</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Conversion Uplift</p>
            </div>
          </div>

        </div>

        {/* Hero Right Visual Section: CINEMATIC AI BUSINESS EXPLORER ROTATING SELECTOR */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">

          {/* Circular Category Selector */}
          <div className="relative w-80 h-80 flex items-center justify-center rounded-full border border-obsidian-border bg-[#080C14]/30">
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              const angle = (idx * 360) / categories.length;
              const radius = 100; // Radius distance
              const x = Math.round(radius * Math.cos((angle * Math.PI) / 180));
              const y = Math.round(radius * Math.sin((angle * Math.PI) / 180));

              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setActiveCategory(cat.key);
                    setShowResult(true);
                  }}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className={`absolute w-12 h-12 rounded-full flex items-center justify-center border transition-all ${
                    activeCategory === cat.key
                      ? 'bg-electric-blue/15 border-electric-blue text-electric-blue shadow-[0_0_12px_rgba(0,240,255,0.4)] scale-110'
                      : 'bg-[#080C14] border-obsidian-border text-gray-400 hover:text-white hover:border-gray-500'
                  }`}
                  title={cat.label}
                >
                  <IconComp className="w-5 h-5" />
                </button>
              );
            })}

            {/* Core Orb UI */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#0E131F] to-indigo-950 border border-electric-blue/35 flex flex-col items-center justify-center p-4 text-center z-10">
              <Bot className="w-8 h-8 text-electric-blue animate-float" />
              <span className="text-[10px] font-black uppercase text-white mt-2">Explorer</span>
            </div>
          </div>

          {/* DYNAMIC SEARCH / SELECTOR RESULT DISPLAY */}
          {showResult && SOLUTIONS_DATA[activeCategory] && (
            <div className="w-full max-w-sm glass-panel p-5 rounded-2xl border border-electric-blue/35 bg-gradient-to-r from-[#0E131F]/90 to-transparent space-y-3.5 animate-scale-up">
              <div className="flex justify-between items-start">
                <span className="text-[9px] bg-electric-blue/10 text-electric-blue px-2 py-0.5 rounded-full font-bold uppercase border border-electric-blue/20">
                  {SOLUTIONS_DATA[activeCategory].agent}
                </span>
                <span className="text-[9px] text-gray-500 font-bold uppercase">Industry Solved</span>
              </div>
              <div>
                <h4 className="text-xs font-black text-white uppercase">{SOLUTIONS_DATA[activeCategory].title}</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">{SOLUTIONS_DATA[activeCategory].benefit}</p>
              </div>
              <div className="pt-2 border-t border-obsidian-border/50 flex justify-between items-center text-[10px]">
                <span className="text-gray-500">Suggested Pricing Model:</span>
                <span className="text-emerald-400 font-bold">{SOLUTIONS_DATA[activeCategory].plan}</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
