import React from 'react';
import { Cpu, Mail, Phone, Clock, Shield, Facebook, Twitter, Linkedin, Send, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to GrowthAI Intelligence reports! Your secure dispatch starts soon.");
  };

  return (
    <footer className="relative bg-[#04060A] border-t border-obsidian-border text-gray-300 pt-20 pb-10 overflow-hidden">
      {/* Background soft glowing orb */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand details */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-obsidian-lighter border border-electric-blue/40">
                <Cpu className="w-5 h-5 text-electric-blue" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-wider text-white">GROWTHAI</span>
                <span className="text-[8px] text-electric-blue tracking-widest font-bold -mt-1">AGENTS</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Never Miss a Lead. Every Customer. Every Time. Deploying autonomous cognitive agents for enterprise revenue acceleration.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-obsidian-lighter border border-obsidian-border text-gray-400 hover:text-electric-blue hover:border-electric-blue/50 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-obsidian-lighter border border-obsidian-border text-gray-400 hover:text-electric-blue hover:border-electric-blue/50 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-obsidian-lighter border border-obsidian-border text-gray-400 hover:text-electric-blue hover:border-electric-blue/50 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-obsidian-lighter border border-obsidian-border text-gray-400 hover:text-electric-blue hover:border-electric-blue/50 transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-6 border-l-2 border-electric-blue pl-3">
              Corporate Map
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <button onClick={() => onNavigate('/')} className="hover:text-electric-blue transition-colors">Enterprise Home</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services')} className="hover:text-electric-blue transition-colors">Automation Services</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/ai-agents')} className="hover:text-electric-blue transition-colors">Cognitive Workforce</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/pricing')} className="hover:text-electric-blue transition-colors">SaaS Plans</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-electric-blue transition-colors">Our Ethos</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-electric-blue transition-colors">Connect</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-6 border-l-2 border-electric-blue pl-3">
              HQ Communications
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-electric-blue shrink-0" />
                <span className="hover:text-white transition-colors">liaison@growthaiagents.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-electric-blue shrink-0" />
                <span className="hover:text-white transition-colors">+1 (800) 555-GROWTH</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-electric-blue shrink-0" />
                <span>Mon - Sun: 24/7/365</span>
              </li>
              <li className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-electric-blue shrink-0" />
                <span className="text-xs bg-electric-blue/10 text-electric-blue px-2.5 py-0.5 rounded border border-electric-blue/20">SOC2 Type II Certified</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-6 border-l-2 border-electric-blue pl-3">
              Growth Intelligence
            </h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Subscribe to the GrowthAI newsletter to receive private briefs on algorithmic conversion metrics & sales-agent optimization.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter corporate email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border focus:border-electric-blue focus:outline-none text-xs transition-colors"
                />
                <button type="submit" className="absolute right-2 top-2 p-1.5 rounded bg-electric-blue/10 border border-electric-blue/20 hover:bg-electric-blue text-electric-blue hover:text-black transition-all">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Legal & Meta section */}
        <div className="pt-8 border-t border-obsidian-border flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {currentYear} GrowthAI Agents Corp. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <button onClick={() => onNavigate('/privacy-policy')} className="hover:text-gray-300 transition-colors">Privacy Policy</button>
            <button onClick={() => onNavigate('/terms-of-service')} className="hover:text-gray-300 transition-colors">Terms of Service</button>
            <span className="text-[#1F2A45]">|</span>
            <span className="text-electric-blue font-semibold">Premium Enterprise Stack</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
