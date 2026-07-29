import React, { useState } from 'react';
import { AppStateProvider, useAppState } from './lib/state';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { RoiCalculator } from './components/RoiCalculator';
import { CaseStudies } from './components/CaseStudies';
import { FaqSection } from './components/FaqSection';
import { Pricing } from './components/Pricing';
import { LeadForm } from './components/LeadForm';
import { Dashboard } from './components/Dashboard';
import { FloatingChat } from './components/FloatingChat';
import { Footer } from './components/Footer';
import { AuthPages } from './components/AuthPages';
import { MarketingPages } from './components/MarketingPages';
import { Blog } from './components/Blog';
import { InteractiveExplorer } from './components/InteractiveExplorer';

import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

function AppContent() {
  const { currentUser, logout, toasts, removeToast } = useAppState();

  // Custom router state since we want 100% build-safe programmatical execution with Zero broken Vite routes!
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [selectedBudget, setSelectedBudget] = useState<string>('');

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLeadFormWithBudget = (budget: string) => {
    setSelectedBudget(budget);
    setCurrentPath('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen justify-between bg-[#06090F] text-white">

      {/* Sticky Premium Navigation */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={logout}
      />

      {/* Dynamic Toast Alert Popups */}
      <div className="fixed bottom-24 left-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
        {toasts && toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => removeToast(t.id)}
            className={`p-4 rounded-xl border pointer-events-auto cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:scale-102 transition-all flex items-start gap-3 animate-slide-up select-none ${
              t.type === 'success' ? 'bg-[#061D15]/95 border-emerald-500/40' :
              t.type === 'error' ? 'bg-[#2D0F14]/95 border-red-500/40' :
              t.type === 'warning' ? 'bg-[#291A09]/95 border-amber-500/40' :
              'bg-[#0E131F]/95 border-electric-blue/40'
            }`}
          >
            {/* Type Indicator Icon */}
            <div className="shrink-0 mt-0.5">
              {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              {t.type === 'error' && <AlertCircle className="w-4 h-4 text-red-400" />}
              {t.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
              {t.type === 'info' && <Info className="w-4 h-4 text-electric-blue" />}
            </div>

            {/* Description Text */}
            <div className="flex-grow space-y-1 text-xs">
              <p className="font-extrabold text-white">{t.title}</p>
              <p className="text-gray-400 leading-relaxed text-[11px]">{t.description}</p>
            </div>

            {/* Close Button */}
            <button className="shrink-0 text-gray-500 hover:text-white transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Main Dynamic Workspace Router */}
      <div className="flex-grow">
        {currentPath === '/' && (
          <div className="animate-fade-in">
            <Hero onNavigate={handleNavigate} />
            <Features />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
              <InteractiveExplorer />
            </div>
            <RoiCalculator />
            <CaseStudies />
            <FaqSection />

            {/* Direct Instant Action Landing Footer CTA */}
            <section className="py-20 relative bg-gradient-to-t from-[#04060A] to-transparent text-center space-y-6">
              <div className="max-w-2xl mx-auto px-4 space-y-4">
                <h2 className="text-2xl sm:text-4xl font-black text-white">Capture Every Single High-Intent Prospect</h2>
                <p className="text-xs text-gray-400">Instantly provision standard cognitive agents and stop lead leakage on your channels inside 15 minutes.</p>
                <div className="flex justify-center gap-4 pt-4">
                  <button
                    onClick={() => handleNavigate('/pricing')}
                    className="px-6 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-black uppercase tracking-wider rounded-lg text-xs hover:scale-103 transition-all"
                  >
                    Deploy Cognitive Workforce
                  </button>
                  <button
                    onClick={() => handleNavigate('/contact')}
                    className="px-6 py-3 bg-obsidian-lighter border border-obsidian-border text-white font-bold rounded-lg text-xs hover:bg-[#0E131F] transition-all"
                  >
                    Book Custom Consultation
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentPath === '/pricing' && (
          <Pricing
            onNavigate={handleNavigate}
            onOpenLeadFormWithBudget={handleOpenLeadFormWithBudget}
          />
        )}

        {currentPath === '/dashboard' && (
          <Dashboard />
        )}

        {(currentPath === '/login' || currentPath === '/signup') && (
          <AuthPages onNavigate={handleNavigate} />
        )}

        {currentPath === '/blog' && (
          <Blog onNavigate={handleNavigate} />
        )}

        {/* Catch-all Marketing and Legals */}
        {['/services', '/ai-agents', '/about', '/contact', '/privacy-policy', '/terms-of-service'].includes(currentPath) && (
          <MarketingPages pagePath={currentPath} onNavigate={handleNavigate} />
        )}

        {/* 404 Fallback Fall-through */}
        {!['/', '/pricing', '/dashboard', '/login', '/signup', '/services', '/ai-agents', '/about', '/contact', '/privacy-policy', '/terms-of-service', '/blog'].includes(currentPath) && (
          <MarketingPages pagePath="/404" onNavigate={handleNavigate} />
        )}
      </div>

      {/* Floating Interactive Live Chat Assistant */}
      <FloatingChat />

      {/* Enterprise Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}
