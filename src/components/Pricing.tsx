import React, { useState } from 'react';
import { Check, Cpu, HelpCircle, ShieldCheck, Sparkles, Building2 } from 'lucide-react';

interface PricingProps {
  onNavigate: (path: string) => void;
  onOpenLeadFormWithBudget?: (budget: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigate, onOpenLeadFormWithBudget }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

  const plans = [
    {
      name: "Standard",
      price: billingCycle === 'monthly' ? "$1,500" : "$1,200",
      desc: "For small-to-medium business operations looking to stop lead leaks and capture 24/7 web conversions.",
      buttonLabel: "DEPLOY WORKFORCE NOW",
      highlight: false,
      features: [
        "24/7 Web AI Receptionist",
        "Lead Qualification Engine",
        "Standard Appointments Auto-Booking",
        "Multilingual Support (3 Languages)",
        "Slack & Standard Email Notifications",
        "Weekly Automated Sales Reports",
        "SSL Secured Sandbox Layer"
      ]
    },
    {
      name: "Premium",
      price: billingCycle === 'monthly' ? "$2,500" : "$2,000",
      desc: "Perfect for scaling teams requiring deep multi-channel automation, webhooks, and core CRM sync.",
      buttonLabel: "DEPLOY WORKFORCE NOW",
      highlight: true,
      features: [
        "Everything in Standard",
        "WhatsApp Automation Core",
        "Omni-channel CRM Sync (HubSpot, Salesforce)",
        "Comprehensive Analytics Dashboard",
        "Multilingual Support (12 Languages)",
        "Custom Automated Email Campaigns",
        "Custom Integration Webhooks",
        "SOC2 Type II Sandbox Encryption"
      ]
    },
    {
      name: "Enterprise Architecture",
      price: "Starting at $25,000+",
      desc: "The ultimate private AI node solution for global enterprises demanding custom voice AI models and SLA.",
      buttonLabel: "REQUEST CONSULTATION",
      highlight: false,
      features: [
        "Everything in Premium",
        "Dedicated Multi-threading Voice AI Nodes",
        "Advanced Cognitive Language Custom Models",
        "Private Schema Dedicated Database Instances",
        "Full Multilingual Support (45+ Languages)",
        "Secure High-Volume API Gateways",
        "99.99% Uptime SLA Agreement",
        "1-on-1 Dedicated Solutions Director"
      ]
    }
  ];

  const handleAction = (planName: string, priceText: string) => {
    if (onOpenLeadFormWithBudget) {
      onOpenLeadFormWithBudget(planName === 'Enterprise Architecture' ? '$25,000+' : priceText);
    } else {
      onNavigate('/contact');
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" /> High ROI Scaling Plans
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Predictable, Flat-Rate Workforce Packages
          </h2>
          <p className="text-sm text-gray-400">
            No unexpected agent processing bills. Select from exactly three premium plans structured for high conversions.
          </p>

          {/* Toggle billing */}
          <div className="inline-flex items-center bg-obsidian-light p-1.5 rounded-xl border border-obsidian-border mt-6">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                billingCycle === 'monthly' ? 'bg-[#06090F] text-electric-blue border border-electric-blue/30 shadow-[0_0_10px_rgba(0,240,255,0.2)]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annually')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                billingCycle === 'annually' ? 'bg-[#06090F] text-electric-blue border border-electric-blue/30 shadow-[0_0_10px_rgba(0,240,255,0.2)]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Annual Save 20%
              <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold">HOT</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((p, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 flex flex-col justify-between space-y-8 relative overflow-hidden transition-all duration-300 ${
                p.highlight
                  ? 'bg-gradient-to-tr from-obsidian-lighter via-[#0F1626] to-indigo-950 border-2 border-electric-blue/80 shadow-[0_0_35px_rgba(0,240,255,0.15)]'
                  : 'glass-panel border border-obsidian-border hover:border-electric-blue/40 hover:shadow-[0_0_20px_rgba(0,240,255,0.05)]'
              }`}
            >
              {p.highlight && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-electric-blue text-black text-[9px] font-black uppercase tracking-widest">
                  <Sparkles className="w-3 h-3" /> MOST POPULAR
                </div>
              )}

              {p.name === "Enterprise Architecture" && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-[9px] font-black uppercase tracking-widest">
                  <Building2 className="w-3.5 h-3.5" /> PRIVATE NODE
                </div>
              )}

              {/* Head Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-white uppercase tracking-wider">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white tracking-tight">{p.price}</span>
                  {p.name !== 'Enterprise Architecture' && (
                    <span className="text-xs text-gray-500 font-semibold uppercase">/ month</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{p.desc}</p>
              </div>

              {/* Action Button */}
              <div>
                <button
                  onClick={() => handleAction(p.name, p.price)}
                  className={`w-full py-4 text-xs font-black tracking-wider uppercase rounded-xl transition-all ${
                    p.highlight
                      ? 'bg-gradient-to-r from-electric-blue to-blue-600 text-black hover:scale-102 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                      : 'bg-obsidian-lighter hover:bg-[#0E131F] border border-electric-blue/30 text-electric-blue hover:border-electric-blue'
                  }`}
                >
                  {p.buttonLabel}
                </button>
              </div>

              {/* Features List */}
              <div className="space-y-4 pt-6 border-t border-obsidian-border/50">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">What's Included</p>
                <ul className="space-y-3">
                  {p.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs">
                      <div className="w-4 h-4 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-electric-blue" />
                      </div>
                      <span className="text-gray-300 leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

        {/* Security / Compliance disclaimer */}
        <div className="mt-16 text-center space-y-2">
          <p className="text-xs text-gray-500 font-semibold flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Secure checkout & fully sandboxed sandbox trials. Custom billing SLA available for global operations.
          </p>
          <p className="text-[10px] text-gray-600">
            For dedicated multi-region architectures or custom SOC2 report request, please coordinate with our support liaison directly.
          </p>
        </div>

      </div>
    </section>
  );
};
