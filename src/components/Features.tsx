import React from 'react';
import {
  Bot,
  Calendar,
  TrendingUp,
  Settings,
  MessageSquare,
  Mail,
  Mic,
  Globe,
  BarChart3,
  PieChart,
  Fingerprint,
  ShieldCheck
} from 'lucide-react';

export const Features: React.FC = () => {
  const list = [
    {
      icon: Bot,
      title: "24/7 AI Receptionist",
      desc: "Instantly reply to incoming customer inquiries at any hour across SMS, web, or customized messaging interfaces."
    },
    {
      icon: Calendar,
      title: "Appointment Booking",
      desc: "Synchronize bidirectional calendars securely to lock in qualified customer consults without human manual oversight."
    },
    {
      icon: Mic,
      title: "Voice AI Integration",
      desc: "Deploy premium responsive acoustic agents utilizing ultra-low latency text-to-speech technologies."
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      desc: "Communicate accurately in approximately 40-50 global languages. Set English or local dialects natively."
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Automation",
      desc: "Synchronize conversations, secure validation, and automated lead tagging via verified WhatsApp integrations."
    },
    {
      icon: Mail,
      title: "Email Automation",
      desc: "Draft highly tailored personalized sales outreach campaigns mapped to automated CRM qualification data."
    },
    {
      icon: Settings,
      title: "CRM Automation",
      desc: "Update customer details, dispatch logs, and pipeline triggers on Salesforce, HubSpot, or custom webhook routing."
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      desc: "Inspect customer volume charts, conversion metrics, performance ratios, and direct bot conversation history."
    },
    {
      icon: PieChart,
      title: "Sales Reports",
      desc: "Generate PDF briefs outlining lead counts, booked appointments, and automated sales velocity reports."
    },
    {
      icon: Fingerprint,
      title: "Lead Qualification",
      desc: "Pre-screen prospects via target questions, processing metrics like budget, goals, and phone verification."
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      desc: "Rest easy with premium SOC2 compliant encryption layers, protected routes, and private user credentials."
    },
    {
      icon: Bot,
      title: "Custom Integrations",
      desc: "Leverage standard modular libraries to link proprietary internal databases using custom JSON webhook APIs."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-indigo-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Bot className="w-3.5 h-3.5" /> Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Comprehensive Suite of Cognitive Workforce Agents
          </h2>
          <p className="text-sm text-gray-400">
            Enterprise-grade modules structured to capture high-intent leads, nurture prospects, and automate pipeline workflows.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {list.map((f, idx) => {
            const IconComponent = f.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-xl glass-panel-hover flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0E131F] border border-[#1F2A45] group-hover:border-electric-blue/40 flex items-center justify-center transition-colors">
                    <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-electric-blue transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-electric-blue transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
