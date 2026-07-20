import React from 'react';
import { Quote, ArrowUpRight, Cpu } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const testimonials = [
    {
      quote: "GrowthAI Agents completely resolved our lead leak. Our conversion rate increased by 42% in the first month alone, completely paying off the monthly system setup.",
      author: "Eleanor Vance",
      role: "VP of Operations",
      company: "Vanguard Global Logistics",
      stats: "+42% Pipeline uplift"
    },
    {
      quote: "The multi-lingual chat and phone qualification system handles over 5,000 queries weekly across 4 languages with absolutely zero human supervision.",
      author: "Kenji Takahashi",
      role: "Managing Director",
      company: "Sora Fintech Group",
      stats: "99.8% Accuracy"
    }
  ];

  return (
    <section className="py-24 bg-[#080B13] relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" /> Corporate Success
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Proven Metric Acceleration
          </h2>
          <p className="text-sm text-gray-400">
            Discover how leading global enterprises maximize revenue capturing using GrowthAI's custom cognitive workforces.
          </p>
        </div>

        {/* Content list */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-8 relative">
              <div className="absolute top-6 right-8 text-electric-blue/15">
                <Quote className="w-12 h-12" />
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold rounded-lg">
                  {t.stats}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-obsidian-border/50">
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-gray-500 font-medium">{t.role}, {t.company}</p>
                </div>
                <div className="flex items-center text-xs text-electric-blue font-semibold hover:underline cursor-pointer">
                  View Full Case Study <ArrowUpRight className="w-4 h-4 ml-0.5" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Partners */}
        <div className="mt-20 pt-12 border-t border-obsidian-border text-center">
          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-8">
            Empowering Teams Worldwide At
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-center opacity-45 grayscale">
            <span className="text-sm font-black text-white tracking-widest uppercase">STRIPE CO</span>
            <span className="text-sm font-black text-white tracking-widest uppercase">VERCEL AGENTS</span>
            <span className="text-sm font-black text-white tracking-widest uppercase">OPENAI DEV</span>
            <span className="text-sm font-black text-white tracking-widest uppercase">LINEAR TEAM</span>
            <span className="text-sm font-black text-white tracking-widest uppercase">NOTION LABS</span>
            <span className="text-sm font-black text-white tracking-widest uppercase">SORA FIN</span>
          </div>
        </div>

      </div>
    </section>
  );
};
