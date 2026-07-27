import React, { useState, useEffect } from 'react';
import { useAppState } from '../lib/state';
import {
  Cpu,
  Search,
  Bot,
  TrendingUp,
  Clock,
  DollarSign,
  ChevronRight,
  Shield,
  Layers,
  Sparkles,
  Zap,
  CheckCircle,
  HelpCircle,
  ClipboardCheck,
  UserCheck,
  FileSpreadsheet,
  Settings,
  ArrowRight,
  AlertTriangle,
  RotateCw,
  Award
} from 'lucide-react';

interface IndustryData {
  key: string;
  label: string;
  overview: string;
  challenges: string[];
  opportunities: string[];
  timeSaved: string;
  revenueGrowth: string;
  recommendedAgents: string[];
  recommendedAutomations: string[];
  suggestedPlan: string;
  roiEstimate: string;
}

const INDUSTRIES_DATABASE: Record<string, IndustryData> = {
  restaurants: {
    key: 'restaurants',
    label: 'Restaurants & Hospitality',
    overview: 'High-speed food operations require instant, multi-lingual booking, automated phone intake, and immediate delivery routing.',
    challenges: ['Missing 45% of off-peak or late-night phone orders', 'High front-of-house labor overheads', 'Slow reservation and table seating logistics'],
    opportunities: ['AI Phone Receptionist capturing late-night takeouts', 'WhatsApp automation answering menu questions', 'Bidirectional calendar integration for VIP tables'],
    timeSaved: '48 hours / week',
    revenueGrowth: '+28% monthly intake',
    recommendedAgents: ['AI Receptionist', 'AI Appointment Booking Agent', 'AI Follow-up Agent'],
    recommendedAutomations: ['Phone-to-SMS Delivery Routing', 'Auto-Calendar Booking Sync', 'VIP Loyalty Tagging'],
    suggestedPlan: 'Premium Plan ($2,500/mo)',
    roiEstimate: '11.2x projected returns'
  },
  hotels: {
    key: 'hotels',
    label: 'Hotels & Lodging',
    overview: 'Premium travel and hospitality require 24/7 localized web concierge assistance to prevent booking leakage to OTA platforms.',
    challenges: ['Paying 15-20% high OTA reservation commissions', 'Unanswered concierge or late-night check-in questions', 'No follow-up on prospective corporate event bookings'],
    opportunities: ['AI Web Concierge speaking 45+ languages', 'Direct bookings engine bypassing OTAs', 'Automated email sequence for corporate retreats'],
    timeSaved: '65 hours / week',
    revenueGrowth: '+32% direct-booking growth',
    recommendedAgents: ['AI Customer Support Agent', 'AI Sales Agent', 'AI Knowledge Assistant'],
    recommendedAutomations: ['Instant Direct Check-in Assistant', 'Multilingual Concierge Router', 'B2B Leads Direct Handoff'],
    suggestedPlan: 'Enterprise Plan ($25,000/yr)',
    roiEstimate: '12.5x projected returns'
  },
  healthcare: {
    key: 'healthcare',
    label: 'Healthcare & Wellness Clinics',
    overview: 'Clinical operations require 100% HIPAA-secure intake, patient triage categorization, and zero-leak calendar schedules.',
    challenges: ['Patient appointment scheduling friction', 'Overworked administrative reception desks', 'Non-compliant messaging of protected health data'],
    opportunities: ['HIPAA-compliant AI Receptionist pre-qualifying symptoms', 'Auto-scheduling checkups direct to clinic EHR software', 'Instant secure SMS reminders to reduce no-shows by 75%'],
    timeSaved: '52 hours / week',
    revenueGrowth: '+22% appointment volume',
    recommendedAgents: ['AI Receptionist', 'AI Appointment Booking Agent', 'AI Document Assistant'],
    recommendedAutomations: ['EHR-Calendar Sync Protocol', 'Triage Risk Routing Escalation', 'Direct SMS Reminders Workflow'],
    suggestedPlan: 'Premium Plan ($2,500/mo)',
    roiEstimate: '10.5x projected returns'
  },
  realestate: {
    key: 'realestate',
    label: 'Real Estate & Brokerages',
    overview: 'High-value real estate transactions live or die by response times. Speed-to-lead under 2 minutes determines contract capture.',
    challenges: ['Missing high-intent midnight buyer inquiries', 'Manual coordination of showing schedules between agents', 'Unqualified buyers wasting broker viewing times'],
    opportunities: ['AI Lead Qualification Agent evaluating budget boundaries', 'Circular showing coordinator linked to broker Google calendars', 'WhatsApp multi-lingual concierge responding to property details instantly'],
    timeSaved: '40 hours / week',
    revenueGrowth: '+35% showing-to-close pipeline',
    recommendedAgents: ['AI Sales Agent', 'AI Lead Qualification Agent', 'AI Appointment Booking Agent'],
    recommendedAutomations: ['MLS Database Listing Puller', 'Google Calendar Multi-Broker Sync', 'High Budget SMS Alert Routing'],
    suggestedPlan: 'Premium Plan ($2,500/mo)',
    roiEstimate: '15.4x projected returns'
  },
  ecommerce: {
    key: 'ecommerce',
    label: 'E-Commerce & Retail',
    overview: 'Global retail spaces require cart recovery, high-speed coupon automation, and round-the-clock returns processing.',
    challenges: ['70%+ shopping cart abandonment rates', 'High cost of human customer support teams', 'Inability to offer customized localized upsells in real-time'],
    opportunities: ['High-speed AI Cart Recovery agent via WhatsApp', 'Autonomous coupon injector on web interfaces', 'Returns & order tracking assistant synced with Shopify'],
    timeSaved: '80 hours / week',
    revenueGrowth: '+41% checkout recovery boost',
    recommendedAgents: ['AI Customer Support Agent', 'AI CRM Assistant', 'AI Follow-up Agent'],
    recommendedAutomations: ['Shopify Cart Sync API Hook', 'Automated Post-Purchase Upsell', 'Returns Verification Flow'],
    suggestedPlan: 'Standard Plan ($1,500/mo)',
    roiEstimate: '14.1x projected returns'
  },
  finance: {
    key: 'finance',
    label: 'Finance & Insurance',
    overview: 'Secure, compliance-focused lead capture and initial questionnaire collection for insurance brokers and financial advisors.',
    challenges: ['Complicated, high-friction multi-field intake forms', 'Extensive compliance qualification delays', 'Poor B2B follow-up speed on client applications'],
    opportunities: ['Secure AI document assistant extracting profile parameters', 'Lead Qualification engine matching underwriting requirements', 'Continuous email/SMS scheduling nodes for quick meetings'],
    timeSaved: '55 hours / week',
    revenueGrowth: '+30% contract capture rate',
    recommendedAgents: ['AI Lead Qualification Agent', 'AI CRM Assistant', 'AI Document Assistant'],
    recommendedAutomations: ['Compliance Security Sandbox Filter', 'Instant Broker CRM Router', 'Intelligent Document OCR Sync'],
    suggestedPlan: 'Enterprise Plan ($25,000/yr)',
    roiEstimate: '12.8x projected returns'
  },
  education: {
    key: 'education',
    label: 'Education & Coaching',
    overview: 'Scaling educational courses and private advisory models require seamless student onboarding, FAQ answering, and enrollment scheduling.',
    challenges: ['High enrollment friction on booking pages', 'Staff spending hours answering repetitive curriculum questions', 'Ineffective tracking of application funnels'],
    opportunities: ['AI Knowledge Assistant serving custom curriculum FAQs', 'Interactive enrollment booking assistant', 'Student follow-up sequences maximizing enrollment yields'],
    timeSaved: '45 hours / week',
    revenueGrowth: '+25% enrollment conversion',
    recommendedAgents: ['AI Appointment Booking Agent', 'AI Knowledge Assistant', 'AI Follow-up Agent'],
    recommendedAutomations: ['Course Platform Student Sync', 'Quiz-driven Application Qualification', 'Syllabus FAQ WebConcierge'],
    suggestedPlan: 'Standard Plan ($1,500/mo)',
    roiEstimate: '9.5x projected returns'
  }
};

const SEARCHABLE_INDUSTRIES = [
  'Restaurants', 'Hotels', 'Healthcare', 'Clinics', 'Dental', 'Real Estate', 'Construction',
  'Education', 'Coaching', 'Finance', 'Insurance', 'Law Firms', 'Ecommerce', 'Retail',
  'Manufacturing', 'Logistics', 'Automobile', 'Travel', 'Fitness', 'Beauty', 'Salon',
  'Spa', 'Marketing Agencies', 'Software Companies', 'Consulting', 'Event Management',
  'Hospitality', 'Home Services'
];

export const InteractiveExplorer: React.FC = () => {
  const { addLead, addToast } = useAppState();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('healthcare');
  const [currentStep, setCurrentStep] = useState<'search' | 'explorer' | 'recommendation' | 'lead-form' | 'assessment'>('search');

  // Lead qualification form state
  const [leadForm, setLeadForm] = useState({
    businessName: '',
    ownerName: '',
    businessType: 'healthcare',
    country: 'United States',
    teamSize: '1-10',
    monthlyVolume: 'Under 100',
    currentProblems: '',
    currentSoftware: '',
    budget: '$2,500/month',
    primaryGoal: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // AI Readiness Assessment state
  const [assessment, setAssessment] = useState({
    q1: '3', // 24/7 capture: 1-5
    q2: '2', // CRM usage: 1-5
    q3: '3', // Response time: 1-5
    q4: '2', // Repetitive questions workload: 1-5
    q5: '3'  // Multi-channel automation level: 1-5
  });
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null);

  // Rotate wheel math
  const industriesList = Object.values(INDUSTRIES_DATABASE);
  const activeIndex = industriesList.findIndex(item => item.key === activeCategory);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.toLowerCase();

    // Quick matching keywords
    let match = 'ecommerce';
    if (q.includes('rest') || q.includes('food') || q.includes('caf') || q.includes('dine') || q.includes('dining')) {
      match = 'restaurants';
    } else if (q.includes('hotel') || q.includes('room') || q.includes('travel') || q.includes('hostel')) {
      match = 'hotels';
    } else if (q.includes('health') || q.includes('doc') || q.includes('dent') || q.includes('med') || q.includes('clin')) {
      match = 'healthcare';
    } else if (q.includes('real') || q.includes('house') || q.includes('agent') || q.includes('broker') || q.includes('home')) {
      match = 'realestate';
    } else if (q.includes('shop') || q.includes('ecom') || q.includes('buy') || q.includes('retail') || q.includes('sale')) {
      match = 'ecommerce';
    } else if (q.includes('fin') || q.includes('ins') || q.includes('tax') || q.includes('pay') || q.includes('law') || q.includes('legal')) {
      match = 'finance';
    } else if (q.includes('edu') || q.includes('teach') || q.includes('coach') || q.includes('course') || q.includes('student')) {
      match = 'education';
    }

    setActiveCategory(match);
    setCurrentStep('explorer');
    addToast('Industry Matched', `Identified optimized AI blueprint parameters for ${INDUSTRIES_DATABASE[match].label}.`, 'success');
  };

  const handleLeadFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};

    if (!leadForm.businessName.trim()) tempErrors.businessName = 'Business Name is required.';
    if (!leadForm.ownerName.trim()) tempErrors.ownerName = 'Owner / Representative Name is required.';
    if (!leadForm.currentProblems.trim()) tempErrors.currentProblems = 'Please list at least one key leakage or problem.';
    if (!leadForm.primaryGoal.trim()) tempErrors.primaryGoal = 'Primary goal is required for AI model alignment.';

    if (Object.keys(tempErrors).length > 0) {
      setFormErrors(tempErrors);
      addToast('Validation Failed', 'Please review required parameters and correct constraints.', 'error');
      return;
    }

    setFormErrors({});
    setIsSubmittingLead(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Network simulation

    // Connect to State CRM Board directly
    addLead({
      name: leadForm.ownerName,
      company: leadForm.businessName,
      email: `${leadForm.ownerName.toLowerCase().replace(/\s/g, '')}@example.com`,
      phone: '+1 (555) 019-2834',
      country: leadForm.country,
      budget: leadForm.budget,
      businessGoal: `${leadForm.primaryGoal}. Monthly volume: ${leadForm.monthlyVolume}. Current Problems: ${leadForm.currentProblems}`
    });

    setIsSubmittingLead(false);
    setLeadSubmitted(true);
    setCurrentStep('assessment');
    addToast('Pipeline Synchronized', 'Lead data securely written to CRM. Proceeding to Readiness Assessment.', 'success');
  };

  const handleCalculateAssessment = () => {
    const total = Number(assessment.q1) + Number(assessment.q2) + Number(assessment.q3) + Number(assessment.q4) + Number(assessment.q5);
    // Score out of 100
    const pct = Math.round((total / 25) * 100);
    setCalculatedScore(pct);
    addToast('Assessment Complete', `AI Readiness Score Calculated: ${pct}%. Report ready.`, 'success');
  };

  const currentCategoryData = INDUSTRIES_DATABASE[activeCategory] || INDUSTRIES_DATABASE.healthcare;

  return (
    <section className="py-16 relative overflow-hidden bg-[#06090F]" id="interactive-explorer">
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#00F0FF]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-electric-blue" /> Cinematic Intelligence Center
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Interactive AI Workforce Explorer
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Search your industry, spin our luxury control dial, and dynamically evaluate custom AI model architectures, ROI projections, and software alignments.
          </p>
        </div>

        {/* STEPPER PROGRESS TIMELINE */}
        <div className="max-w-4xl mx-auto grid grid-cols-5 gap-2 text-center pb-4">
          {[
            { step: 'search', label: '1. Search Industry' },
            { step: 'explorer', label: '2. Rotary Explorer' },
            { step: 'recommendation', label: '3. AI Solution Recommendation' },
            { step: 'lead-form', label: '4. Lead Qualification' },
            { step: 'assessment', label: '5. Readiness Assessment' }
          ].map((item, idx) => {
            const isActive = currentStep === item.step;
            return (
              <button
                key={idx}
                onClick={() => setCurrentStep(item.step as any)}
                className={`py-2 px-1 rounded-lg border text-[10px] font-bold uppercase transition-all ${
                  isActive
                    ? 'bg-electric-blue/10 border-electric-blue text-electric-blue shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                    : 'bg-obsidian-light/40 border-obsidian-border text-gray-500 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* MAIN DYNAMIC JOURNEY SWITCHBOARD */}
        <div className="glass-panel p-8 rounded-3xl border border-obsidian-border bg-gradient-to-b from-[#0A0F1D]/90 to-[#06090F]/95">

          {/* TAB 1: INDUSTRY SEARCH */}
          {currentStep === 'search' && (
            <div className="space-y-8 max-w-2xl mx-auto text-center py-8 animate-fade-in">
              <div className="space-y-3">
                <Bot className="w-12 h-12 text-electric-blue mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">What Industry are we Transforming?</h3>
                <p className="text-xs text-gray-400">
                  Input your business vertical below. Our Cognitive Engine will map tailored agents, time-savings formulas, and conversion models instantly.
                </p>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative flex items-center bg-[#06090F] border border-obsidian-border focus-within:border-electric-blue/60 rounded-xl p-2 transition-all">
                <Search className="w-5 h-5 text-gray-500 ml-3" />
                <input
                  type="text"
                  placeholder="e.g. Dental Clinic, Marketing Agency, Boutique Hotel, Real Estate..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 focus:ring-0 text-xs text-white px-3 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold text-xs uppercase rounded-lg hover:scale-103 transition-all shrink-0 cursor-pointer"
                >
                  Analyze Industry
                </button>
              </form>

              {/* Suggestions Grid */}
              <div className="space-y-2 pt-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Suggested Industry Databases:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {industriesList.map((ind) => (
                    <button
                      key={ind.key}
                      onClick={() => {
                        setActiveCategory(ind.key);
                        setCurrentStep('explorer');
                        addToast('Industry Selected', `Loaded blueprint for ${ind.label}.`, 'info');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-obsidian border border-obsidian-border text-[10px] text-gray-300 hover:text-electric-blue hover:border-electric-blue/50 transition-all font-bold"
                    >
                      {ind.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ROTARY CONTROL EXPLORER */}
          {currentStep === 'explorer' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
              {/* Left Column: Rotary Dial */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-center">Rotate Dial Control Interface</p>

                {/* Dial Wheel */}
                <div className="relative w-72 h-72 rounded-full border border-obsidian-border flex items-center justify-center bg-[#06090F]">
                  {industriesList.map((ind, index) => {
                    const angle = (index * 360) / industriesList.length;
                    const radius = 96; // Distance from center
                    const x = Math.round(radius * Math.cos((angle * Math.PI) / 180));
                    const y = Math.round(radius * Math.sin((angle * Math.PI) / 180));
                    const isSelected = activeCategory === ind.key;

                    return (
                      <button
                        key={ind.key}
                        onClick={() => {
                          setActiveCategory(ind.key);
                          addToast('Explorer Switched', `Dial loaded ${ind.label}.`, 'info');
                        }}
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                        className={`absolute w-10 h-10 rounded-full flex items-center justify-center border text-xs font-black transition-all ${
                          isSelected
                            ? 'bg-electric-blue/20 border-electric-blue text-electric-blue shadow-[0_0_12px_rgba(0,240,255,0.4)] scale-115'
                            : 'bg-obsidian-light/60 border-obsidian-border text-gray-400 hover:text-white hover:border-gray-500'
                        }`}
                        title={ind.label}
                      >
                        {ind.label.charAt(0)}
                      </button>
                    );
                  })}

                  {/* Core Dial Orb */}
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#080C14] to-indigo-950 border border-electric-blue/30 flex flex-col items-center justify-center text-center p-3 z-10 shadow-[inset_0_0_15px_rgba(0,240,255,0.2)]">
                    <RotateCw className="w-6 h-6 text-electric-blue animate-spin" style={{ animationDuration: '10s' }} />
                    <span className="text-[8px] font-extrabold uppercase text-gray-400 mt-1">Spin Selector</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold">Selected Industry:</span>
                  <span className="text-xs text-electric-blue font-extrabold uppercase tracking-wide">{currentCategoryData.label}</span>
                </div>
              </div>

              {/* Right Column: Detailed Blueprint Metrics */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] bg-electric-blue/10 text-electric-blue px-2.5 py-0.5 rounded-full font-bold uppercase border border-electric-blue/20">
                    Industry Blueprint
                  </span>
                  <h3 className="text-2xl font-black text-white">{currentCategoryData.label}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{currentCategoryData.overview}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Challenges Panel */}
                  <div className="p-5 rounded-xl bg-[#06090F] border border-obsidian-border space-y-3">
                    <span className="text-[9px] text-red-400 uppercase font-bold tracking-widest block">Primary Friction Points</span>
                    <ul className="space-y-2 text-[11px] text-gray-400">
                      {currentCategoryData.challenges.map((ch, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-500/70 shrink-0 mt-0.5" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Opportunities Panel */}
                  <div className="p-5 rounded-xl bg-[#06090F] border border-obsidian-border space-y-3">
                    <span className="text-[9px] text-emerald-400 uppercase font-bold tracking-widest block">AI Opportunities</span>
                    <ul className="space-y-2 text-[11px] text-gray-300">
                      {currentCategoryData.opportunities.map((op, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{op}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Growth and Time saved projections */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-electric-blue/20 bg-electric-blue/5 text-center">
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Est. Weekly Time Savings</span>
                    <p className="text-lg font-black text-white flex items-center justify-center gap-1.5 mt-0.5">
                      <Clock className="w-4 h-4 text-electric-blue" /> {currentCategoryData.timeSaved}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Est. Revenue Multiplier Boost</span>
                    <p className="text-lg font-black text-emerald-400 flex items-center justify-center gap-1.5 mt-0.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400" /> {currentCategoryData.revenueGrowth}
                    </p>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setCurrentStep('recommendation')}
                    className="px-5 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-bold uppercase rounded-lg hover:scale-102 flex items-center gap-2 transition-all cursor-pointer"
                  >
                    View Recommended AI Solutions
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SMART AI RECOMMENDATIONS CARD DECK */}
          {currentStep === 'recommendation' && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center space-y-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Recommended Agents Configuration</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">AI Solution Match for {currentCategoryData.label}</h3>
                <p className="text-xs text-gray-400 max-w-xl mx-auto">
                  Our system matched exactly {currentCategoryData.recommendedAgents.length} agents and {currentCategoryData.recommendedAutomations.length} custom automations optimized for your scale.
                </p>
              </div>

              {/* Recommended agent grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {currentCategoryData.recommendedAgents.map((ag, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#06090F] border border-obsidian-border space-y-4 hover:border-electric-blue/40 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 bg-electric-blue/10 text-electric-blue rounded-lg">
                          <Bot className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">Ready</span>
                      </div>
                      <h4 className="text-xs font-black text-white uppercase">{ag}</h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed">
                        Deploy a highly localized conversational node to handle repetitive queries and secure custom calendar bookings effortlessly.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-obsidian-border/50 text-[10px] space-y-1 text-gray-400">
                      <div className="flex justify-between">
                        <span>Why Useful:</span>
                        <span className="text-white font-bold">Stops lead leakage</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ROI Return:</span>
                        <span className="text-emerald-400 font-bold">{currentCategoryData.roiEstimate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Automations and Suggested plans */}
              <div className="p-6 rounded-2xl border border-obsidian-border bg-[#06090F]/80 flex flex-col md:flex-row justify-between items-stretch gap-6">
                <div className="space-y-3 flex-1">
                  <p className="text-[9px] text-electric-blue font-bold uppercase tracking-widest flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Tailored Automations Blueprint
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentCategoryData.recommendedAutomations.map((aut, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-lg bg-obsidian-light text-[10px] text-gray-300 font-bold border border-obsidian-border">
                        {aut}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 p-4 rounded-xl bg-obsidian-light border border-obsidian-border text-center flex flex-col justify-center min-w-[200px]">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Suggested Target Package</span>
                  <p className="text-sm font-extrabold text-white mt-1">{currentCategoryData.suggestedPlan}</p>
                  <span className="text-[10px] text-emerald-400 font-bold block mt-1">{currentCategoryData.roiEstimate}</span>
                </div>
              </div>

              {/* Navigation controls */}
              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setCurrentStep('explorer')}
                  className="px-4 py-2 border border-obsidian-border hover:border-gray-500 rounded text-xs text-gray-400 hover:text-white"
                >
                  Back to Rotary Selector
                </button>
                <button
                  onClick={() => setCurrentStep('lead-form')}
                  className="px-5 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-bold uppercase rounded-lg hover:scale-102 flex items-center gap-2 transition-all cursor-pointer"
                >
                  Secure Direct CRM Integration Form
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: LEAD QUALIFICATION FORM */}
          {currentStep === 'lead-form' && (
            <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
              <div className="text-center space-y-2">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block">Secure Lead Qualification Pipeline</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Qualify Your AI Business Integration</h3>
                <p className="text-xs text-gray-400">
                  Provide structural organizational parameters. Captured leads feed immediately to our central CRM pipeline with active webhooks.
                </p>
              </div>

              <form onSubmit={handleLeadFormSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Business Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Business / Company Name</label>
                    <input
                      type="text"
                      required
                      value={leadForm.businessName}
                      onChange={(e) => setLeadForm({ ...leadForm, businessName: e.target.value })}
                      placeholder="Atelier Labs"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none focus:border-electric-blue text-white"
                    />
                    {formErrors.businessName && <p className="text-[10px] text-red-400 mt-0.5">{formErrors.businessName}</p>}
                  </div>

                  {/* Representative Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Owner / Lead Representative Name</label>
                    <input
                      type="text"
                      required
                      value={leadForm.ownerName}
                      onChange={(e) => setLeadForm({ ...leadForm, ownerName: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none focus:border-electric-blue text-white"
                    />
                    {formErrors.ownerName && <p className="text-[10px] text-red-400 mt-0.5">{formErrors.ownerName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Team Size */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Corporate Team Size</label>
                    <select
                      value={leadForm.teamSize}
                      onChange={(e) => setLeadForm({ ...leadForm, teamSize: e.target.value })}
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none text-white"
                    >
                      <option value="1-10">1 - 10 employees</option>
                      <option value="11-50">11 - 50 employees</option>
                      <option value="51-200">51 - 200 employees</option>
                      <option value="200+">200+ Enterprise scale</option>
                    </select>
                  </div>

                  {/* Customer Volume */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Monthly Customer Traffic</label>
                    <select
                      value={leadForm.monthlyVolume}
                      onChange={(e) => setLeadForm({ ...leadForm, monthlyVolume: e.target.value })}
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none text-white"
                    >
                      <option value="Under 100">Under 100 queries</option>
                      <option value="100-1000">100 - 1,000 queries</option>
                      <option value="1000-5000">1,000 - 5,000 queries</option>
                      <option value="5000+">5,000+ high volume</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Target Budget Limit</label>
                    <select
                      value={leadForm.budget}
                      onChange={(e) => setLeadForm({ ...leadForm, budget: e.target.value })}
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none text-white"
                    >
                      <option value="$1,500/month">Standard Plan ($1,500/mo)</option>
                      <option value="$2,500/month">Premium Plan ($2,500/mo)</option>
                      <option value="$25,000+">Enterprise Custom ($25,000+)</option>
                    </select>
                  </div>
                </div>

                {/* Problems and Goal */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase block">Current Operational Friction & Problem</label>
                  <input
                    type="text"
                    required
                    value={leadForm.currentProblems}
                    onChange={(e) => setLeadForm({ ...leadForm, currentProblems: e.target.value })}
                    placeholder="Missing 35% of off-peak incoming client bookings on weekends"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none focus:border-electric-blue text-white"
                  />
                  {formErrors.currentProblems && <p className="text-[10px] text-red-400 mt-0.5">{formErrors.currentProblems}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase block">Primary Integration Goal / Metric Target</label>
                  <input
                    type="text"
                    required
                    value={leadForm.primaryGoal}
                    onChange={(e) => setLeadForm({ ...leadForm, primaryGoal: e.target.value })}
                    placeholder="Automate all WhatsApp appointment schedule confirmations & sync with Google Calendar"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 focus:outline-none focus:border-electric-blue text-white"
                  />
                  {formErrors.primaryGoal && <p className="text-[10px] text-red-400 mt-0.5">{formErrors.primaryGoal}</p>}
                </div>

                {/* Submitting state actions */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep('recommendation')}
                    className="px-4 py-3 bg-obsidian-light border border-obsidian-border rounded text-gray-400 font-bold hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingLead}
                    className="flex-1 py-3.5 bg-gradient-to-r from-electric-blue via-blue-600 to-indigo-700 text-black font-extrabold uppercase rounded-xl hover:scale-101 disabled:opacity-40 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmittingLead ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        QUALIFYING PIPELINE LEAD...
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="w-4 h-4" />
                        SUBMIT LEAD PROTOCOL & ASSESS READINESS
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 5: AI READINESS ASSESSMENT */}
          {currentStep === 'assessment' && (
            <div className="max-w-2xl mx-auto space-y-6 animate-fade-in text-xs">
              <div className="text-center space-y-2">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block">Cognitive Readiness Matrix</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">AI Integration Preparedness Questionnaire</h3>
                <p className="text-xs text-gray-400">
                  Evaluate your current workflows to generate a personalized preparedness score and immediate technical action checklist.
                </p>
              </div>

              <div className="space-y-4 p-6 rounded-2xl bg-[#06090F] border border-obsidian-border">
                {/* Q1 */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-200 block">Q1: How much of your weekly customer inquiry volume arrives off-peak (nights/weekends)?</label>
                  <select
                    value={assessment.q1}
                    onChange={(e) => setAssessment({ ...assessment, q1: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-xs text-white"
                  >
                    <option value="1">Minimal (Less than 10%)</option>
                    <option value="3">Moderate (10% - 35%)</option>
                    <option value="5">Extensive (More than 35% — High risk of lead leakage)</option>
                  </select>
                </div>

                {/* Q2 */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-200 block">Q2: What is your team's current target CRM system utilization level?</label>
                  <select
                    value={assessment.q2}
                    onChange={(e) => setAssessment({ ...assessment, q2: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-xs text-white"
                  >
                    <option value="1">Fully Automated & Connected</option>
                    <option value="3">Manual Spreadsheet Updates</option>
                    <option value="5">Zero Structured CRM/Spreadsheet Ingests</option>
                  </select>
                </div>

                {/* Q3 */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-200 block">Q3: What is the current speed-to-lead response timeline on new digital queries?</label>
                  <select
                    value={assessment.q3}
                    onChange={(e) => setAssessment({ ...assessment, q3: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-xs text-white"
                  >
                    <option value="1">Under 5 minutes (Industry Ideal)</option>
                    <option value="3">Within 1 to 4 hours</option>
                    <option value="5">Next Business Day or Longer</option>
                  </select>
                </div>

                {/* Q4 */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-200 block">Q4: How repetitive are your customer support, pricing, or appointment questions?</label>
                  <select
                    value={assessment.q4}
                    onChange={(e) => setAssessment({ ...assessment, q4: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-xs text-white"
                  >
                    <option value="1">Very Unique / Customized Consults</option>
                    <option value="3">Moderate repetition (Syllabus, pricing, hours)</option>
                    <option value="5">Highly repetitive (80%+ identical queries daily)</option>
                  </select>
                </div>

                {/* Q5 */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-200 block">Q5: Do you communicate with prospects across multiple channels (SMS, WhatsApp, Email, WebChat)?</label>
                  <select
                    value={assessment.q5}
                    onChange={(e) => setAssessment({ ...assessment, q5: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-xs text-white"
                  >
                    <option value="1">Only one channel</option>
                    <option value="3">Two core channels</option>
                    <option value="5">Multi-channel operations (Prone to administrative delays)</option>
                  </select>
                </div>

                <button
                  onClick={handleCalculateAssessment}
                  className="w-full py-3.5 bg-electric-blue text-black font-black uppercase text-xs rounded-xl hover:scale-101 transition-all cursor-pointer"
                >
                  CALCULATE AI PREPAREDNESS SCORE
                </button>
              </div>

              {/* Assessment Report Results Card */}
              {calculatedScore !== null && (
                <div className="p-6 rounded-2xl border border-emerald-500/25 bg-[#061D15]/80 space-y-4 animate-scale-up">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="space-y-1.5 text-center sm:text-left">
                      <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded font-black uppercase border border-emerald-500/20">
                        Matrix Score Ready
                      </span>
                      <h4 className="text-sm font-black text-white uppercase">Your AI Integration Preparedness Index</h4>
                      <p className="text-[11px] text-gray-300">
                        {calculatedScore >= 70 ? 'CRITICAL HIGH DEMAND: Automating will yield immediate +30%+ overhead reduction.' :
                         calculatedScore >= 40 ? 'MODERATE PREPAREDNESS: High potential for appointment & WhatsApp recovery workflows.' :
                         'STABLE STANDBY: Recommend Starting with a simple 24/7 web concierge first.'}
                      </p>
                    </div>

                    <div className="w-20 h-20 rounded-full border-2 border-emerald-400/40 flex items-center justify-center font-black text-white text-2xl bg-emerald-500/10">
                      {calculatedScore}%
                    </div>
                  </div>

                  {/* Immediate next action checklist */}
                  <div className="pt-4 border-t border-emerald-500/20 space-y-2.5">
                    <p className="text-[10px] text-gray-300 font-extrabold uppercase">Immediate Checklist Actions:</p>
                    <div className="space-y-2 text-[11px] text-gray-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Provision Standard Web AI Receptionist node on active channels</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Initialize Google Calendar bidirectional sync module to eliminate booking delay</span>
                      </div>
                      {calculatedScore >= 60 && (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Connect secure WhatsApp Business API wrapper to recover cart drop leaks</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
