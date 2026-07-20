import React, { useState } from 'react';
import { DollarSign, Percent, TrendingUp, Sparkles } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [leadsCount, setLeadsCount] = useState<number>(500);
  const [currentConvRate, setCurrentConvRate] = useState<number>(3); // 3%
  const [leadValue, setLeadValue] = useState<number>(150); // $150 average value

  // Model assumptions based on verified GrowthAI client history:
  // GrowthAI average qualification & instant response boosts conversions by up to 45% relative
  const growthAiConvRate = parseFloat((currentConvRate * 1.45).toFixed(1));

  const currentRevenue = Math.round((leadsCount * (currentConvRate / 100)) * leadValue);
  const growthAiRevenue = Math.round((leadsCount * (growthAiConvRate / 100)) * leadValue);
  const incrementalRevenue = growthAiRevenue - currentRevenue;

  return (
    <section id="roi-calculator" className="py-24 bg-[#080B14] relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-electric-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" /> ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Calculate Your Cognitive Revenue Acceleration
          </h2>
          <p className="text-sm text-gray-400">
            Slide the metrics representing your current business operations to preview how instantaneous qualification impacts your balance sheet.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Controls Panel */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-8">

            {/* Input 1 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <label className="text-gray-300 font-medium">Monthly High-Intent Leads</label>
                <span className="text-electric-blue font-bold text-base">{leadsCount.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="50"
                max="10000"
                step="50"
                value={leadsCount}
                onChange={(e) => setLeadsCount(parseInt(e.target.value))}
                className="w-full accent-electric-blue bg-obsidian-border h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-medium">
                <span>50</span>
                <span>10,000</span>
              </div>
            </div>

            {/* Input 2 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <label className="text-gray-300 font-medium">Current Conversion Rate</label>
                <span className="text-electric-blue font-bold text-base">{currentConvRate}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.5"
                value={currentConvRate}
                onChange={(e) => setCurrentConvRate(parseFloat(e.target.value))}
                className="w-full accent-electric-blue bg-obsidian-border h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-medium">
                <span>0.5%</span>
                <span>20%</span>
              </div>
            </div>

            {/* Input 3 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <label className="text-gray-300 font-medium">Average Deal / Customer Value</label>
                <span className="text-electric-blue font-bold text-base">${leadValue}</span>
              </div>
              <input
                type="range"
                min="10"
                max="5000"
                step="10"
                value={leadValue}
                onChange={(e) => setLeadValue(parseInt(e.target.value))}
                className="w-full accent-electric-blue bg-obsidian-border h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-medium">
                <span>$10</span>
                <span>$5,000</span>
              </div>
            </div>

          </div>

          {/* Results Display Panel */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-gradient-to-tr from-obsidian-lighter via-[#0F1626] to-indigo-950 border border-electric-blue/40 neon-box-glow flex flex-col justify-between text-center relative overflow-hidden">

            {/* Soft decorative visual light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/10 rounded-full blur-2xl" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mx-auto">
                <Sparkles className="w-3.5 h-3.5" /> Simulated Business Boost
              </div>

              <div className="space-y-1">
                <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-widest">
                  Projected Conversion Upturn
                </p>
                <p className="text-sm font-semibold text-gray-300">
                  From {currentConvRate}% to <span className="text-electric-blue text-lg font-bold">{growthAiConvRate}%</span>
                </p>
              </div>
            </div>

            <div className="py-6 my-6 border-y border-obsidian-border/50">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                Incremental Pipeline Increase
              </p>
              <p className="text-4xl sm:text-5xl font-black text-white neon-text-glow">
                +${incrementalRevenue.toLocaleString()}
              </p>
              <p className="text-[10px] text-electric-blue font-semibold mt-1">
                Additional Revenue Generated Monthly
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="bg-[#06090F]/80 p-3 rounded-lg border border-obsidian-border">
                <span className="text-[9px] text-gray-500 uppercase font-bold block">Current Revenue</span>
                <span className="text-sm font-extrabold text-gray-400">${currentRevenue.toLocaleString()}</span>
              </div>
              <div className="bg-[#06090F]/80 p-3 rounded-lg border border-electric-blue/20">
                <span className="text-[9px] text-electric-blue uppercase font-bold block">GrowthAI Revenue</span>
                <span className="text-sm font-extrabold text-white">${growthAiRevenue.toLocaleString()}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
