import React from 'react';
import { Cpu, Shield, Bot, Calendar, Sparkles, TrendingUp, DollarSign, Activity } from 'lucide-react';

interface HeroProps {
  onNavigate: (path: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">

      {/* Absolute Glow Layers */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-electric-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-12 left-10 w-40 h-40 rounded-full bg-blue-600/5 blur-[80px] pointer-events-none" />

      {/* Decorative Interactive Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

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

        {/* Hero Right Visual Section (AI Globe Animation Concept) */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full aspect-square max-w-[400px] lg:max-w-none flex items-center justify-center">

            {/* Spinning Rings */}
            <div className="absolute inset-0 border-2 border-dashed border-electric-blue/15 rounded-full animate-spin [animation-duration:40s]" />
            <div className="absolute inset-8 border border-dashed border-indigo-500/20 rounded-full animate-spin [animation-duration:20s] [animation-direction:reverse]" />
            <div className="absolute inset-16 border-2 border-dotted border-white/10 rounded-full animate-spin [animation-duration:60s]" />

            {/* Core Orb UI */}
            <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-[#0E131F] to-indigo-950 border border-electric-blue/45 neon-box-glow flex flex-col items-center justify-center p-6 text-center z-10 animate-float">

              <div className="relative mb-4">
                <div className="p-3 bg-obsidian-light rounded-2xl border border-electric-blue/30">
                  <Bot className="w-10 h-10 text-electric-blue" />
                </div>
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#06090F]" />
              </div>

              <span className="text-xs font-bold text-white uppercase tracking-widest">Titan Active Agent</span>
              <span className="text-[10px] text-gray-400 mt-1">Multi-Threading Language Model</span>

              {/* Micro activity indicators */}
              <div className="flex items-center gap-1.5 mt-4 bg-obsidian-lighter px-3 py-1.5 rounded-full border border-obsidian-border">
                <Activity className="w-3 h-3 text-electric-blue animate-pulse" />
                <span className="text-[9px] text-electric-blue font-bold tracking-wider uppercase">Live Sync: 40+ Channels</span>
              </div>

            </div>

            {/* Float badges orbiting */}
            <div className="absolute -top-4 -right-2 glass-panel border-electric-blue/30 px-3.5 py-2.5 rounded-xl flex items-center gap-2 animate-bounce [animation-duration:4s]">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] text-gray-500 font-bold uppercase">Booking Rate</span>
                <span className="text-[11px] text-white font-extrabold">+84% Conversion</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 glass-panel border-electric-blue/30 px-3.5 py-2.5 rounded-xl flex items-center gap-2 animate-bounce [animation-duration:5s]">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] text-gray-500 font-bold uppercase">Average ROI</span>
                <span className="text-[11px] text-white font-extrabold">12x Multiplier</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
