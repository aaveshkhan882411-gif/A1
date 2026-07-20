import React from 'react';
import { Cpu, ShieldCheck, HelpCircle, Activity, ArrowUpRight, Check } from 'lucide-react';
import { LeadForm } from './LeadForm';

interface MarketingPagesProps {
  pagePath: string;
  onNavigate: (path: string) => void;
}

export const MarketingPages: React.FC<MarketingPagesProps> = ({ pagePath, onNavigate }) => {

  if (pagePath === '/services') {
    return (
      <div className="py-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-electric-blue uppercase tracking-widest bg-electric-blue/10 px-3 py-1 rounded-full border border-electric-blue/20">
            PREMIUM SERVICES
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Enterprise Cognitive Solutions</h1>
          <p className="text-sm text-gray-400">Stopping prospect leakage with autonomous multi-threading messaging, Voice AI nodes, and full pipeline integrations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Autonomous Messaging Concierge",
              desc: "Enable 24/7 client response flows. Our widgets qualification screens every organic hit, scheduling sales calls bidirectional to your Cal.com, Calendly or Outlook networks instantly.",
              bullets: ["Multi-Language active tracking", "Budget qualification thresholds", "Automated custom tag sync"]
            },
            {
              title: "High-Acoustic Voice AI",
              desc: "Deploy lightning fast low-latency phone answering models trained natively on custom training knowledge graphs to support sales or support inquiries with precise precision.",
              bullets: ["Human-like vocal modulation", "Automated follow-up dispatches", "Call summary transcription logs"]
            }
          ].map((srv, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-white">{srv.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{srv.desc}</p>
                <ul className="space-y-2 pt-2 text-xs">
                  {srv.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2 text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onNavigate('/contact')}
                className="py-3 bg-obsidian-lighter hover:bg-[#0E131F] border border-electric-blue/30 text-electric-blue text-xs font-bold uppercase rounded-lg tracking-wider transition-colors block text-center"
              >
                Inquire About Service
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (pagePath === '/ai-agents') {
    return (
      <div className="py-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-electric-blue uppercase tracking-widest bg-electric-blue/10 px-3 py-1 rounded-full border border-electric-blue/20">
            COGNITIVE WORKFORCE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Our Cognitive Workforce</h1>
          <p className="text-sm text-gray-400">Autonomous sales, scheduling and qualification agents built for high converting multi-region international entities.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              name: "GrowthCore Titan",
              role: "Lead Intake & CRM Qualification",
              desc: "Screens prospect queries on site channels, validates real budget, gathers company metadata and maps leads pipeline triggers automatically inside Salesforce or HubSpot.",
              badge: "WEB & MESSAGING"
            },
            {
              name: "GrowthCore Acoustic",
              role: "Low Latency Voice Orchestrator",
              desc: "Resolves phone leads instantly. Outlined to book and schedule meetings bidirectional with high speed linguistic processing.",
              badge: "VOICE AI"
            },
            {
              name: "GrowthCore Omni-Dispatch",
              role: "Outreach & Nurturing Automation",
              desc: "Formulates structured, personalized SMS/WhatsApp and email followups based on qualification parameters to turn prospects into closed contracts.",
              badge: "MULTI-CHANNEL"
            }
          ].map((agent, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl border border-obsidian-border hover:border-electric-blue/40 flex flex-col justify-between space-y-6 transition-all duration-300">
              <div className="space-y-4">
                <span className="text-[9px] bg-electric-blue/15 text-electric-blue border border-electric-blue/25 px-2 py-0.5 rounded font-black uppercase tracking-wider">{agent.badge}</span>
                <h3 className="text-lg font-black text-white">{agent.name}</h3>
                <p className="text-xs text-gray-500 font-bold -mt-2">{agent.role}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{agent.desc}</p>
              </div>
              <button
                onClick={() => onNavigate('/pricing')}
                className="w-full py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-bold rounded-lg uppercase tracking-wider hover:scale-102 transition-all block text-center"
              >
                Deploy This Agent
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (pagePath === '/about') {
    return (
      <div className="py-20 space-y-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-electric-blue uppercase tracking-widest">ABOUT THE BRAND</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Our Ethos & Architecture</h1>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">We are high-performance software engineers, architects, and AI designers focused on building reliable revenue capturing engines for global enterprises.</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-obsidian-border space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-electric-blue" />
            Empowering 24/7 Operational Independence
          </h2>
          <p className="text-xs text-gray-300 leading-relaxed">
            Founded in 2024, GrowthAI Agents emerged from a singular operational frustration: billions of dollars in high-intent leads are lost annually simply due to slow qualification times and inadequate off-hours response. By executing robust, secure, and multi-threaded cognitive models, we enable global entities to securely capture, screen, and convert every incoming lead instantly.
          </p>
          <p className="text-xs text-gray-300 leading-relaxed">
            Our technology represents the pinnacle of private schema isolated architecture. With direct SOC2 compliance frameworks, enterprise-grade rate limiters, and highly modular API webhooks, we ensure your client records remain strictly isolated, secure, and scalable.
          </p>
        </div>
      </div>
    );
  }

  if (pagePath === '/contact') {
    return (
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold text-electric-blue uppercase tracking-widest bg-electric-blue/10 px-3 py-1 rounded-full border border-electric-blue/20">
              CONNECT HQ
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Coordinate Deployment</h1>
            <p className="text-sm text-gray-400">Map out your private node requirements or coordinate billing SLA details with our systems liaison team directly.</p>
          </div>

          <div className="space-y-4 text-xs text-gray-300 bg-obsidian-light/60 p-6 rounded-xl border border-obsidian-border">
            <div>
              <p className="text-gray-500 uppercase font-bold text-[9px] tracking-widest">Business Email</p>
              <p className="font-extrabold text-white text-sm mt-0.5">liaison@growthaiagents.com</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase font-bold text-[9px] tracking-widest">HQ Phone Line</p>
              <p className="font-extrabold text-white text-sm mt-0.5">+1 (800) 555-GROWTH</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase font-bold text-[9px] tracking-widest">Business Coordinates</p>
              <p className="font-semibold text-gray-400 mt-0.5">GrowthAI Agents Corporate Headquarters<br />One Infinite Loop, Suite 100<br />San Francisco, CA 94111</p>
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="h-44 rounded-xl bg-obsidian-light border border-obsidian-border flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.08)_1px,transparent_1px)] bg-[size:20px_20px] opacity-70" />
            <div className="text-center space-y-1 relative z-10 p-4">
              <span className="text-[10px] text-electric-blue uppercase tracking-widest font-black block">HQ RADAR ACTIVE</span>
              <p className="text-[11px] text-gray-400">Precision Location Coordinates Locked</p>
            </div>
          </div>

        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <LeadForm onSuccessCallback={() => onNavigate('/dashboard')} />
        </div>

      </div>
    );
  }

  if (pagePath === '/privacy-policy' || pagePath === '/terms-of-service') {
    const isPrivacy = pagePath === '/privacy-policy';
    return (
      <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in space-y-10">
        <div className="space-y-4">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block">ADMINISTRATIVE POLICY NODE</span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {isPrivacy ? 'Privacy Policy Agreement' : 'Terms of Service Agreement'}
          </h1>
          <p className="text-xs text-gray-400">Effective Revision: July 19, 2024</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-obsidian-border text-xs text-gray-300 space-y-6 leading-relaxed">
          {isPrivacy ? (
            <>
              <h3 className="text-sm font-bold text-white uppercase">1. Data Storage & Schema Isolation</h3>
              <p>We operate strict private SQL database schema structures. Any customer conversation details, lead parameter logs, email outreach flows, or validated phone numbers gathered during automated operations remain completely isolated. GrowthAI Agents does not resell or lease your customer metadata.</p>

              <h3 className="text-sm font-bold text-white uppercase">2. Security Compliance Framework</h3>
              <p>Our infrastructure undergoes constant SOC2 Type II compliance reviews. SSL transport layer certificates protect raw transactional API webhooks, safeguarding your CRM system parameters from unauthenticated calls.</p>
            </>
          ) : (
            <>
              <h3 className="text-sm font-bold text-white uppercase">1. Licensing & Subscription Node Terms</h3>
              <p>SaaS platform subscriptions (Standard, Premium, and custom Enterprise agreements) specify set monthly computational resources. Overdue invoice balance transitions may trigger automatic node suspension safeguards until core clearance is established.</p>

              <h3 className="text-sm font-bold text-white uppercase">2. Liability Limits</h3>
              <p>While our conversational modeling and qualified appointment triggers demonstrate high accuracy parameters (99.8%+ nominal), user-side entities hold direct final oversight of all automated messaging conversions and final CRM records updates.</p>
            </>
          )}
        </div>
      </div>
    );
  }

  // Fallback / 404
  return (
    <div className="py-24 text-center max-w-md mx-auto px-4 animate-fade-in space-y-6">
      <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-400 text-lg font-black shadow-[0_0_20px_rgba(239,68,68,0.15)]">
        404
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-black text-white tracking-tight">Node Unresolved</h1>
        <p className="text-xs text-gray-400 leading-relaxed">
          The requested routing parameter does not map to any active enterprise pages on the GrowthAI gateway tree.
        </p>
      </div>
      <button
        onClick={() => onNavigate('/')}
        className="inline-block px-6 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-black uppercase rounded-lg tracking-wider"
      >
        Fallback to Home
      </button>
    </div>
  );
};
