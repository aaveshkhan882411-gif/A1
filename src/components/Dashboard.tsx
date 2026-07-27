import React, { useState, useEffect } from 'react';
import { useAppState, Lead, Appointment, Conversation } from '../lib/state';
import { CrmBoard } from './CrmBoard';
import { growthAiApi, ApiKey, PaymentInvoice } from '../lib/api';
import {
  Users,
  TrendingUp,
  Calendar,
  MessageSquare,
  Sparkles,
  Sliders,
  LogOut,
  Database,
  Bell,
  Cpu,
  CreditCard,
  Check,
  Activity,
  Filter,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  Send,
  UserCheck,
  Key,
  Download,
  AlertTriangle,
  Play,
  Eye,
  RefreshCw,
  PlusCircle,
  Copy,
  LayoutDashboard,
  Coins,
  Store,
  MessageCircle,
  BarChart3,
  Receipt,
  Search,
  FileText,
  User,
  CheckCircle,
  Trash,
  HelpCircle,
  ArrowUpRight,
  Bookmark,
  Share2,
  Upload,
  Layers,
  Percent
} from 'lucide-react';

interface MarketAgent {
  id: string;
  name: string;
  desc: string;
  benefits: string;
  tasks: string[];
  roi: string;
  setupStatus: 'Active' | 'Available';
  usageStats: string;
  category: string;
}

const MARKETPLACE_AGENTS: MarketAgent[] = [
  { id: '1', name: 'AI Receptionist', desc: 'Saves front desk resources with instant automated greeting and symptom pre-qualification.', benefits: 'Reduces wait times by 75%, intercepts offline leads.', tasks: ['Greeting', 'Lead Capture', 'Basic FAQ Routing'], roi: '11.2x returns', setupStatus: 'Active', usageStats: '12,410 queries', category: 'Customer Care' },
  { id: '2', name: 'AI Sales Agent', desc: 'Closes prospective leads directly inside high-intent chat threads with urgency tactics.', benefits: 'Boosts booking conversions by 42%.', tasks: ['Price Negotiation', 'Feature Demo Mapping', 'Urgency Injecting'], roi: '15.4x returns', setupStatus: 'Active', usageStats: '8,902 queries', category: 'Sales' },
  { id: '3', name: 'AI Customer Support Agent', desc: 'Answers 24/7 technical FAQs and scales multilingual queries seamlessly.', benefits: 'Saves 52 support hours weekly.', tasks: ['Troubleshooting', 'System FAQ answers', 'Multilingual Translation'], roi: '9.8x returns', setupStatus: 'Active', usageStats: '22,410 queries', category: 'Customer Care' },
  { id: '4', name: 'AI Appointment Booking Agent', desc: 'Securely syncs with calendars to auto-book briefings without human friction.', benefits: 'Zero scheduling overlaps, direct CRM syncing.', tasks: ['Calendar Syncing', 'Schedule Selection', 'Email Confirmation'], roi: '12.5x returns', setupStatus: 'Active', usageStats: '5,102 bookings', category: 'Operations' },
  { id: '5', name: 'AI CRM Assistant', desc: 'Autonomously reads, qualifies, and logs lead parameters directly to HubSpot or Salesforce.', benefits: 'Eliminates administrative spreadsheet drift.', tasks: ['Data Enrichment', 'Lead Scoring', 'Status Updates'], roi: '10.5x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Operations' },
  { id: '6', name: 'AI WhatsApp Assistant', desc: 'Executes high-speed cart recovery and promotions directly inside user mobile threads.', benefits: 'Reduces cart drops by 41%.', tasks: ['Cart Recovery', 'Instant Promotions', 'OTP Verifications'], roi: '14.1x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Sales' },
  { id: '7', name: 'AI Email Assistant', desc: 'Dispatches highly structured, personalized email sequences to unqualified targets.', benefits: 'Doubles inbound pipeline response rates.', tasks: ['Drip Sequences', 'Lead Reactivation', 'Manual Review Alerts'], roi: '8.4x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Marketing' },
  { id: '8', name: 'AI Voice Assistant', desc: 'Ultra-low latency conversational voice agent delivering standard outbound check-ins.', benefits: 'Saves 40 call center desk hours weekly.', tasks: ['Outbound Calls', 'Confirmation Dialing', 'Speech-to-Text'], roi: '12.8x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Operations' },
  { id: '9', name: 'AI Lead Qualification Agent', desc: 'Identifies budget ranges and primary goals to highlight high-value targets.', benefits: 'Highlights top $25k+ target profiles.', tasks: ['Budget Analysis', 'B2B Profiling', 'Prioritization Tagging'], roi: '13.5x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Sales' },
  { id: '10', name: 'AI Analytics Agent', desc: 'Compiles and plots continuous productivity, queries speed, and automation insights.', benefits: 'Ensures data-backed workforce planning.', tasks: ['Metric aggregation', 'PDF Report Generation', 'Anomaly Detection'], roi: '9.2x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Analytics' },
  { id: '11', name: 'AI Workflow Automation Agent', desc: 'Triggers multi-step custom webhooks based on qualifying triggers.', benefits: 'Zero human intervention in routing pipelines.', tasks: ['Webhook Dispatching', 'JSON Parsing', 'Integration Testing'], roi: '11.8x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Operations' },
  { id: '12', name: 'AI Knowledge Assistant', desc: 'Serves customized company FAQs and syllabus outlines instantly.', benefits: 'Stops repetitive student and client questioning.', tasks: ['FAQ Loading', 'Topic Indexing', 'Context Retrieval'], roi: '9.5x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Support' },
  { id: '13', name: 'AI Document Assistant', desc: 'Reads, matches, and parses unstructured PDF files and client briefs.', benefits: 'Bypasses standard manual OCR hurdles.', tasks: ['PDF Extraction', 'Content Verification', 'Data Formatting'], roi: '10.2x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Support' },
  { id: '14', name: 'AI Social Media Assistant', desc: 'Autonomously generates high-converting marketing posts and responds to comments.', benefits: 'Boosts social organic traffic levels by 30%.', tasks: ['Post Scheduling', 'Comment Intercepting', 'Tone Adjusting'], roi: '7.8x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Marketing' },
  { id: '15', name: 'AI Marketing Assistant', desc: 'Launches and structures micro-budget testing ad sequences.', benefits: 'Decreases cost-per-acquisition metrics by 22%.', tasks: ['Ad Copy Creation', 'Audience Matching', 'CPC Tracking'], roi: '11.4x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Marketing' },
  { id: '16', name: 'AI HR Assistant', desc: 'Onboards corporate team members and resolves internal standard policy FAQs.', benefits: 'Reduces internal HR processing workloads by 45%.', tasks: ['Onboarding Flow', 'Policy Lookup', 'Team Invites'], roi: '6.5x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Operations' },
  { id: '17', name: 'AI Recruitment Assistant', desc: 'Screens applicant resumes and pre-qualifies candidate budget fits.', benefits: 'Filters high-match talent within minutes.', tasks: ['Resume Screening', 'Pre-Interview Booking', 'Feedback Tracking'], roi: '8.9x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Operations' },
  { id: '18', name: 'AI Finance Assistant', desc: 'Autonomously compiles payment receipts, coupon claims, and billing logs.', benefits: 'Maintains error-free ledger compliance.', tasks: ['Ledger Tracking', 'Invoicing Match', 'Discounts Applying'], roi: '12.0x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Analytics' },
  { id: '19', name: 'AI Reporting Assistant', desc: 'Emails monthly executive KPI reports and revenue optimizations.', benefits: 'Zero administrative overheads for partners.', tasks: ['Email Reporting', 'Excel Generating', 'Optimization Tips'], roi: '8.2x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Analytics' },
  { id: '20', name: 'AI Business Intelligence Assistant', desc: 'Analyzes long-term conversion rates and predicts target scale budgets.', benefits: 'Identifies high-growth pipelines instantly.', tasks: ['Trend Modeling', 'Predictive Analysis', 'Lead Routing Strategy'], roi: '14.5x returns', setupStatus: 'Available', usageStats: '0 queries', category: 'Analytics' }
];

export const Dashboard: React.FC = () => {
  const {
    currentUser,
    leads,
    updateLeadStatus,
    conversations,
    addConversationMessage,
    appointments,
    updateAppointmentStatus,
    notifications,
    markNotificationRead,
    clearNotifications,
    activityLogs,
    settings,
    updateSettings,
    logout,
    addToast
  } = useAppState();

  const isAdmin = currentUser?.role === 'admin';

  // Navigation tabs
  const [adminTab, setAdminTab] = useState<'overview' | 'crm' | 'chats' | 'calendar' | 'bot-config' | 'billing-admin' | 'logs'>('overview');
  const [clientTab, setClientTab] = useState<'workspace' | 'marketplace' | 'builder' | 'chat' | 'analytics' | 'developer-keys' | 'billing'>('workspace');

  // Multi-threading AI Credit System State
  const [credits, setCredits] = useState({
    monthlyTotal: 50000,
    remaining: 38450,
    usageHistory: [
      { date: '2026-07-27', action: 'AI Support Chat Run', cost: 120 },
      { date: '2026-07-26', action: 'AI Appointment Scheduling Match', cost: 250 },
      { date: '2026-07-25', action: 'WhatsApp Cart Recovery Sequence', cost: 400 },
      { date: '2026-07-24', action: 'System Setup Sandbox Compile', cost: 1500 }
    ]
  });

  // Client Chat Workspace state
  const [activeChatThread, setActiveChatThread] = useState<string>('c-1');
  const [clientMessageText, setClientMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const currentChat = conversations.find(c => c.id === activeChatThread) || conversations[0];

  // AI Agent Builder parameters
  const [builderConfig, setBuilderConfig] = useState({
    name: 'Atelier Core Assistant',
    role: 'Lead Ingestion & Support Concierge',
    tone: 'casual' as 'professional' | 'casual' | 'assertive',
    instructions: 'Always welcome the client nicely. Capture their budget and prompt for Google Calendar scheduling sync.',
    webhook: 'https://api.growthai.agents/webhooks/v1',
    knowledgeFileName: ''
  });

  // Security / API keys state
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [keyNameInput, setKeyNameInput] = useState('');

  // Payments / Billing states
  const [invoices, setInvoices] = useState<PaymentInvoice[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedCheckoutPlan, setSelectedCheckoutPlan] = useState<'Standard' | 'Premium' | 'Enterprise' | 'Custom'>('Premium');
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0); // percentage
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Admin Billing states
  const [adminCoupons, setAdminCoupons] = useState([
    { code: 'GROWTH30', discount: 30, description: '30% Off Partner Setup' },
    { code: 'ENTERPRISE90', discount: 90, description: 'SLA Node Discount' }
  ]);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState('20');
  const [refundRequests, setRefundRequests] = useState([
    { id: 'REF-091', company: 'Quantum Tech Inc.', amount: 1500, status: 'Pending' },
    { id: 'REF-042', company: 'Atelier Group', amount: 2500, status: 'Processed' }
  ]);

  // Sync / Load Initial Security and Billing
  useEffect(() => {
    let active = true;
    const fetchSecurityAndBilling = async () => {
      const keys = await growthAiApi.getApiKeys();
      const invs = await growthAiApi.getInvoices();
      if (active) {
        setApiKeys(keys);
        setInvoices(invs);
      }
    };
    fetchSecurityAndBilling();
    return () => { active = false; };
  }, []);

  const handleSendClientMessage = async () => {
    if (!clientMessageText.trim()) return;
    const msgText = clientMessageText;
    setClientMessageText('');

    // Append user message
    addConversationMessage(activeChatThread, 'user', msgText);

    // Consume AI Credits
    const creditCost = Math.round(Math.random() * 80 + 40);
    setCredits(prev => ({
      ...prev,
      remaining: Math.max(0, prev.remaining - creditCost),
      usageHistory: [
        { date: new Date().toISOString().split('T')[0], action: `AI Agent Response Core - ${currentChat?.topic || 'General'}`, cost: creditCost },
        ...prev.usageHistory
      ]
    }));

    setIsTyping(true);
    await new Promise(res => setTimeout(res, 1200)); // typing effect

    let botResponse = "That is a stellar inquiry. Let me look at how we can leverage GrowthAI to automate that process for you!";
    if (msgText.toLowerCase().includes('price') || msgText.toLowerCase().includes('cost')) {
      botResponse = "GrowthAI operates on flexible flat-rate SLA packages. Standard is $1,500/mo, Premium is $2,500/mo, and Enterprise Custom packages start at $25,000/yr.";
    } else if (msgText.toLowerCase().includes('schedule') || msgText.toLowerCase().includes('book')) {
      botResponse = "Excellent. I have synchronized our Google Calendar scheduling node. Let me know what date and email to lock in!";
    }

    addConversationMessage(activeChatThread, 'agent', botResponse);
    setIsTyping(false);
    addToast('Response Generated', `Cognitive agent processed inquiry. ${creditCost} credits deducted.`, 'info');
  };

  // Create Key action
  const handleCreateApiKey = async () => {
    const key = await growthAiApi.createApiKey(keyNameInput || 'Default CRM Integration');
    const updated = await growthAiApi.getApiKeys();
    setApiKeys(updated);
    setKeyNameInput('');
    addToast('API Key Generated', 'Created secure CRM integration credential key.', 'success');
  };

  // Revoke Key action
  const handleRevokeApiKey = async (keyVal: string) => {
    await growthAiApi.revokeApiKey(keyVal);
    const updated = await growthAiApi.getApiKeys();
    setApiKeys(updated);
    addToast('Credentials Revoked', 'API key access terminated immediately.', 'warning');
  };

  // Agent Builder compiling action
  const handleSaveBuilderConfig = async () => {
    addToast('Compiling Model...', 'Testing model configurations & training instruction sets...', 'info');
    await new Promise(res => setTimeout(res, 1000));
    addToast('Compilation Succeeded', `Custom AI agent "${builderConfig.name}" published to Marketplace successfully!`, 'success');
  };

  // Purchase Credits action
  const handlePurchaseAdditionalCredits = () => {
    setCredits(prev => ({
      ...prev,
      remaining: prev.remaining + 20000
    }));
    addToast('Credits Loaded', 'Loaded 20,000 bonus credits securely ($150 billed to registered card).', 'success');
  };

  // Apply checkout coupon
  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase().trim();
    const found = adminCoupons.find(c => c.code === code);
    if (found) {
      setAppliedDiscount(found.discount);
      addToast('Coupon Applied', `Code verified: ${found.discount}% off regular monthly allocation rate.`, 'success');
    } else {
      addToast('Invalid Coupon', 'Coupon parameters not found inside our secure ledger.', 'error');
    }
  };

  // Stripe Checkout Action
  const handleStripeCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cardForm.number.length < 15 || cardForm.expiry.length < 4 || cardForm.cvc.length < 3) {
      addToast('Validation Failed', 'Specify standard structured card credit formats to satisfy verification.', 'error');
      return;
    }
    setIsProcessingPayment(true);
    await new Promise(res => setTimeout(res, 1500));

    const priceMap = { Standard: 1500, Premium: 2500, Enterprise: 25000, Custom: 5000 };
    const originalPrice = priceMap[selectedCheckoutPlan];
    const discountedPrice = Math.round(originalPrice * (1 - appliedDiscount / 100));

    const last4 = cardForm.number.slice(-4);
    await growthAiApi.createInvoice(selectedCheckoutPlan, discountedPrice, 'Visa', last4);

    const updated = await growthAiApi.getInvoices();
    setInvoices(updated);

    setIsProcessingPayment(false);
    setPaymentSuccess(true);
    addToast('Payment Successful', `Stripe captured and allocated plan ${selectedCheckoutPlan}!`, 'success');

    setTimeout(() => {
      setPaymentSuccess(false);
      setShowCheckoutModal(false);
      setCardForm({ number: '', expiry: '', cvc: '', name: '' });
      setCouponCode('');
      setAppliedDiscount(0);
    }, 2000);
  };

  // Export chats
  const handleExportChat = (convo: Conversation) => {
    const transcript = convo.messages.map(m => `[${m.sender.toUpperCase()} - ${m.timestamp}]: ${m.text}`).join('\n');
    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `GrowthAI-ChatTranscript-${convo.id}.txt`);
    a.click();
    addToast('Transcript Saved', 'Downloaded chat sequence text file.', 'success');
  };

  // Admin Coupons addition
  const handleAddAdminCoupon = () => {
    if (!newCouponCode.trim() || !newCouponDiscount) return;
    setAdminCoupons(prev => [
      ...prev,
      { code: newCouponCode.toUpperCase().trim(), discount: Number(newCouponDiscount), description: 'Custom Admin Promo' }
    ]);
    setNewCouponCode('');
    addToast('Coupon Staged', `Staged coupon code ${newCouponCode.toUpperCase()} on active billing rules.`, 'success');
  };

  const handleApproveRefund = (id: string) => {
    setRefundRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Processed' } : r));
    addToast('Refund Authorized', `authorized and returned client capital block for request ${id}.`, 'success');
  };

  // Unauthorized guard
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#06090F]">
        <div className="glass-panel p-8 rounded-2xl max-w-md text-center space-y-4 border border-red-500/25">
          <ShieldCheck className="w-12 h-12 text-red-500 mx-auto animate-pulse" />
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">Session Token Absent</h2>
          <p className="text-xs text-gray-400">Please establish a secure session or log in with verified credentials to view this private workspace node.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#06090F] flex flex-col lg:flex-row border-t border-obsidian-border text-white">

      {/* PORTAL SIDEBAR */}
      <aside className="w-full lg:w-64 bg-[#080C14] border-b lg:border-b-0 lg:border-r border-obsidian-border p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">

          {/* Active Profile Info */}
          <div className="flex items-center gap-3 bg-obsidian-light p-3 rounded-xl border border-obsidian-border">
            <div className="w-10 h-10 rounded-lg bg-electric-blue/10 border border-electric-blue/40 flex items-center justify-center font-black text-electric-blue shrink-0">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-white truncate">{currentUser.name}</span>
              <span className="text-[10px] text-gray-400 truncate">{currentUser.company || 'Enterprise Partner'}</span>
              <span className="text-[9px] uppercase font-semibold text-electric-blue tracking-wider mt-0.5">{currentUser.role} Control Node</span>
            </div>
          </div>

          {/* Dynamic tabs based on user role */}
          <nav className="space-y-1.5">
            {isAdmin ? (
              <>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 px-3">Administrative Engine</p>

                <button
                  onClick={() => setAdminTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'overview' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue animate-pulse' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-electric-blue" /> Overview Dashboard
                </button>

                <button
                  onClick={() => setAdminTab('crm')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'crm' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-indigo-400" /> Leads CRM Kanban
                  </span>
                  <span className="bg-electric-blue/20 text-electric-blue text-[9px] px-2 py-0.5 rounded-full font-bold">{leads.length}</span>
                </button>

                <button
                  onClick={() => setAdminTab('chats')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'chats' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-emerald-400" /> Chat Interceptor
                  </span>
                  <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[9px] px-2 py-0.5 rounded-full font-bold">
                    {conversations.filter(c => c.status === 'handoff').length} FLAG
                  </span>
                </button>

                <button
                  onClick={() => setAdminTab('calendar')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'calendar' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-amber-400" /> Schedulers (EHR)
                  </span>
                  <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full font-bold">
                    {appointments.filter(a => a.status === 'scheduled').length}
                  </span>
                </button>

                <button
                  onClick={() => setAdminTab('bot-config')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'bot-config' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Sliders className="w-4 h-4 text-rose-400" /> System Bot Prompt
                </button>

                <button
                  onClick={() => setAdminTab('billing-admin')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'billing-admin' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Receipt className="w-4 h-4 text-amber-500" /> Coupons & Refunds
                  </span>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded">REV</span>
                </button>

                <button
                  onClick={() => setAdminTab('logs')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'logs' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Activity className="w-4 h-4 text-cyan-400" /> SOC2 Security Logs
                </button>
              </>
            ) : (
              <>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 px-3">AI Operating System</p>

                <button
                  onClick={() => setClientTab('workspace')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'workspace' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Cpu className="w-4 h-4 text-electric-blue" /> Space Control
                </button>

                <button
                  onClick={() => setClientTab('marketplace')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'marketplace' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Store className="w-4 h-4 text-emerald-400" /> AI Agents Marketplace
                </button>

                <button
                  onClick={() => setClientTab('builder')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'builder' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Sliders className="w-4 h-4 text-indigo-400" /> AI Agent Builder
                </button>

                <button
                  onClick={() => setClientTab('chat')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'chat' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue animate-pulse' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-rose-400" /> Real-Time Chat Workspace
                  </span>
                  <span className="bg-rose-500/10 text-rose-400 text-[9px] px-1.5 py-0.5 rounded font-bold">LIVE</span>
                </button>

                <button
                  onClick={() => setClientTab('analytics')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'analytics' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 text-yellow-400" /> AI Usage Analytics
                </button>

                <button
                  onClick={() => setClientTab('developer-keys')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'developer-keys' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Key className="w-4 h-4 text-cyan-400" /> Developer API Keys
                </button>

                <button
                  onClick={() => setClientTab('billing')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'billing' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-amber-400" /> Billing & Invoices
                  </span>
                  <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold">SLA</span>
                </button>
              </>
            )}
          </nav>

        </div>

        {/* Terminate active cookie sessions */}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-xs font-bold text-red-400 hover:bg-red-500/10 p-2.5 rounded-lg transition-colors mt-8 cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          Terminate Secure Session
        </button>
      </aside>

      {/* MAIN DYNAMIC CONTENT WORKSPACE */}
      <main className="flex-grow p-6 lg:p-10 space-y-8 overflow-x-hidden">

        {/* ===================== ADMIN PANELS ===================== */}
        {isAdmin && (
          <>
            {/* TAB 1: ADMIN OVERVIEW */}
            {adminTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                      <Database className="w-6 h-6 text-electric-blue animate-pulse" />
                      Cognitive Global Console Node
                    </h1>
                    <p className="text-xs text-gray-400">Review total system traffic, qualified leads, secure audit flows, and billing metrics.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-emerald-400 font-extrabold uppercase bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      operation stable — 99.997% Uptime
                    </span>
                  </div>
                </div>

                {/* KPI stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Qualified Pipeline Leads</span>
                      <p className="text-2xl font-black text-white">{leads.length}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">+18% Monthly Boost</span>
                    </div>
                    <div className="p-3 bg-electric-blue/10 text-electric-blue rounded-lg">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Active Agent Dialogs</span>
                      <p className="text-2xl font-black text-white">{conversations.length}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">100% SLA compliance</span>
                    </div>
                    <div className="p-3 bg-indigo-50/10 text-indigo-400 rounded-lg">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Auto Appointments</span>
                      <p className="text-2xl font-black text-white">
                        {appointments.filter(a => a.status === 'scheduled').length}
                      </p>
                      <span className="text-[9px] text-emerald-400 font-bold block">Bidirectional Calendar Sync</span>
                    </div>
                    <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
                      <Calendar className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black">SaaS MRR Growth</span>
                      <p className="text-2xl font-black text-white">$148,200</p>
                      <span className="text-[9px] text-electric-blue font-bold block">12.5x Standard ROI</span>
                    </div>
                    <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Sub-grid charts and details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1">
                      <BarChart3 className="w-4 h-4 text-electric-blue" />
                      MRR / Revenue optimization Trends (LTV: $42,500 Average)
                    </h3>
                    <div className="h-44 flex items-end justify-between gap-2 pt-6 border-b border-obsidian-border/50 pb-2">
                      {[
                        { month: 'Jan', val: '40%' },
                        { month: 'Feb', val: '55%' },
                        { month: 'Mar', val: '45%' },
                        { month: 'Apr', val: '70%' },
                        { month: 'May', val: '82%' },
                        { month: 'Jun', val: '95%' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full bg-gradient-to-t from-blue-600 to-electric-blue rounded-t" style={{ height: item.val }} />
                          <span className="text-[10px] text-gray-500">{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Top Subscriptions</h3>
                    <div className="space-y-3.5 text-xs text-gray-400">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Standard Plan</span>
                        <span className="text-electric-blue font-bold">42 accounts (28%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Premium Plan</span>
                        <span className="text-electric-blue font-bold">85 accounts (57%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">Enterprise Plan</span>
                        <span className="text-electric-blue font-bold">22 accounts (15%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Import/Export payload backup controllers */}
                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-electric-blue" />
                    Audit Database backups & Restore Schema
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <button
                      onClick={async () => {
                        const json = await growthAiApi.exportDatabase();
                        const blob = new Blob([json], { type: 'application/json' });
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.setAttribute('href', url);
                        a.setAttribute('download', `GrowthAI-SaaS-DB-${Date.now()}.json`);
                        a.click();
                        addToast('Backup Ready', 'Downloaded SOC2 encrypted state JSON.', 'success');
                      }}
                      className="px-4 py-2.5 bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-xs font-bold rounded-lg flex items-center gap-2 cursor-pointer transition-all"
                    >
                      <Download className="w-4 h-4 text-electric-blue" /> Export State Payload JSON
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CRM DRAG AND DROP */}
            {adminTab === 'crm' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Leads Pipeline Board</h1>
                  <p className="text-xs text-gray-400">Drag or drop candidate leads to synchronize qualification flags instantly.</p>
                </div>
                <CrmBoard />
              </div>
            )}

            {/* TAB 3: ADMIN CHAT OVERRIDES */}
            {adminTab === 'chats' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Administrative Interceptor</h1>
                  <p className="text-xs text-gray-400">Monitor continuous conversation thread sessions and send human overrides.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[550px]">
                  {/* Left Threads */}
                  <div className="lg:col-span-4 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border font-bold text-xs uppercase text-gray-500">
                      Active Customer Threads
                    </div>
                    <div className="flex-grow overflow-y-auto divide-y divide-obsidian-border/40">
                      {conversations.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => setActiveChatThread(c.id)}
                          className={`p-4 cursor-pointer text-xs space-y-1.5 transition-all ${
                            c.id === activeChatThread ? 'bg-electric-blue/5 border-l-2 border-electric-blue' : 'hover:bg-obsidian-light/20'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white truncate max-w-[130px]">{c.clientName}</span>
                            {c.status === 'handoff' && (
                              <span className="bg-amber-500/15 border border-amber-500/30 text-[9px] px-1.5 py-0.5 rounded text-amber-400 font-bold uppercase shrink-0">
                                Handoff
                              </span>
                            )}
                          </div>
                          <p className="text-gray-400 text-[11px] truncate">{c.topic}</p>
                          <span className="text-[9px] text-gray-500 text-right block">
                            {new Date(c.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interceptor chat */}
                  <div className="lg:col-span-8 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden h-full">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-black text-white">{currentChat?.clientName}</h4>
                        <p className="text-[9px] text-gray-500">{currentChat?.topic}</p>
                      </div>
                      <span className="text-xs text-electric-blue font-bold uppercase bg-electric-blue/10 px-2.5 py-1 rounded">
                        Interception Node Active
                      </span>
                    </div>

                    <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-obsidian/30 text-xs">
                      {currentChat?.messages.map((m) => (
                        <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`p-3 rounded-xl max-w-[70%] leading-relaxed ${
                            m.sender === 'user'
                              ? 'bg-obsidian-light border border-obsidian-border text-gray-300'
                              : 'bg-electric-blue/10 border border-electric-blue/30 text-white'
                          }`}>
                            <span className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">{m.sender}</span>
                            <p>{m.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-obsidian-light border-t border-obsidian-border flex gap-3">
                      <input
                        type="text"
                        placeholder="Force manual override response..."
                        value={clientMessageText}
                        onChange={(e) => setClientMessageText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendClientMessage()}
                        className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                      <button
                        onClick={handleSendClientMessage}
                        className="p-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-bold rounded-lg hover:scale-103 transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-black" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: CALENDAR EHR */}
            {adminTab === 'calendar' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Calendar Briefings Console</h1>
                  <p className="text-xs text-gray-400">Review meeting invitations scheduled autonomously by your cognitive concierges.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold uppercase">
                            {appt.status}
                          </span>
                          <span className="text-[10px] text-gray-500">ID: #{appt.id}</span>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">{appt.leadName}</h4>
                          <p className="text-[11px] text-gray-400">{appt.email}</p>
                        </div>
                        <div className="pt-2 border-t border-obsidian-border/50 text-xs text-gray-300 flex justify-between">
                          <span>{appt.date}</span>
                          <span>at {appt.time}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-obsidian-border/50 text-[10px]">
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'completed')}
                          className="flex-1 py-2 bg-emerald-500/10 hover:bg-emerald-500 hover:text-black text-emerald-400 font-bold uppercase rounded cursor-pointer transition-all"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'canceled')}
                          className="py-2 px-3 bg-red-500/10 text-red-400 font-bold uppercase rounded cursor-pointer hover:bg-red-500 hover:text-white transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: BOT PROMPT CONFIG */}
            {adminTab === 'bot-config' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">System Model configurations</h1>
                  <p className="text-xs text-gray-400">Reconfigure default machine parameters, tone profiles, and secure integrations.</p>
                </div>

                <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-3xl space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Cognitive Bot name</label>
                      <input
                        type="text"
                        value={settings.aiName}
                        onChange={(e) => updateSettings({ aiName: e.target.value })}
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Default Tonality profile</label>
                      <select
                        value={settings.aiTone}
                        onChange={(e) => updateSettings({ aiTone: e.target.value as any })}
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none text-white font-bold"
                      >
                        <option value="professional">Enterprise Professional</option>
                        <option value="casual">Casual Collaborative</option>
                        <option value="assertive">Assertive Conversion Driven</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1 pt-4 border-t border-obsidian-border/50">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Webhook Callback Trigger Endpoints</label>
                    <input
                      type="text"
                      value={settings.webhookUrl}
                      onChange={(e) => updateSettings({ webhookUrl: e.target.value })}
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none text-white"
                    />
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400 p-4 rounded-lg">
                    System settings synced with enterprise pipeline variables successfully.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: ADMIN BILLING & COUPONS */}
            {adminTab === 'billing-admin' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Admin SaaS Billing Console</h1>
                  <p className="text-xs text-gray-400">Manage promotional coupons, analyze user refunds, and track partner invoice revenue ledger items.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Create Coupon */}
                  <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1">
                      <Percent className="w-4 h-4 text-emerald-400" /> Staging billing Coupons
                    </h3>

                    <div className="space-y-3 pt-2 text-xs">
                      <div>
                        <label className="text-[10px] text-gray-500 uppercase font-bold">Coupon Code</label>
                        <input
                          type="text"
                          placeholder="e.g. PARTNER50"
                          value={newCouponCode}
                          onChange={(e) => setNewCouponCode(e.target.value)}
                          className="w-full bg-[#06090F] border border-obsidian-border rounded p-2.5 text-white focus:outline-none mt-1 uppercase"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-gray-500 uppercase font-bold">Discount Percentage (%)</label>
                        <select
                          value={newCouponDiscount}
                          onChange={(e) => setNewCouponDiscount(e.target.value)}
                          className="w-full bg-[#06090F] border border-obsidian-border rounded p-2.5 text-white focus:outline-none mt-1"
                        >
                          <option value="10">10% Off</option>
                          <option value="20">20% Off</option>
                          <option value="30">30% Off</option>
                          <option value="50">50% Off</option>
                          <option value="90">90% Off SLA</option>
                        </select>
                      </div>

                      <button
                        onClick={handleAddAdminCoupon}
                        className="w-full py-2.5 bg-emerald-500 text-black font-extrabold uppercase rounded hover:scale-101 transition-all mt-3 cursor-pointer"
                      >
                        Create billing Coupon
                      </button>
                    </div>

                    {/* Coupons Ledger */}
                    <div className="pt-4 border-t border-obsidian-border/50 space-y-2">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Staged Coupons List:</p>
                      <div className="space-y-1 text-[11px]">
                        {adminCoupons.map((c, idx) => (
                          <div key={idx} className="flex justify-between p-2 bg-obsidian rounded border border-obsidian-border">
                            <span className="font-mono text-electric-blue font-bold">{c.code}</span>
                            <span className="text-emerald-400 font-bold">{c.discount}% Discount</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Refunds management */}
                  <div className="lg:col-span-7 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-rose-400" /> Refund Request Interceptor
                    </h3>

                    <div className="space-y-3.5 pt-2">
                      {refundRequests.map((req) => (
                        <div key={req.id} className="p-4 bg-[#06090F] rounded-xl border border-obsidian-border/80 flex items-center justify-between">
                          <div className="space-y-1">
                            <p className="font-extrabold text-white">{req.company}</p>
                            <span className="text-[9px] text-gray-500 block">Request #{req.id} | Amount: ${req.amount}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                              req.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                            }`}>
                              {req.status}
                            </span>
                            {req.status === 'Pending' && (
                              <button
                                onClick={() => handleApproveRefund(req.id)}
                                className="px-3 py-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded font-bold uppercase text-[9px] hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                              >
                                Process Refund
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: SOC2 AUDIT LOGS */}
            {adminTab === 'logs' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Security Audit Logging Ledger</h1>
                  <p className="text-xs text-gray-400">Verifiable logging of system actions to satisfy continuous SOC2 sandbox verification checks.</p>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border">
                  <div className="space-y-2 max-h-[450px] overflow-y-auto text-xs">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-[#06090F] border border-obsidian-border/50 rounded flex justify-between items-center">
                        <div className="space-y-0.5">
                          <p className="font-bold text-gray-300">
                            {log.action} — <span className="text-electric-blue text-[10px]">{log.performedBy}</span>
                          </p>
                          {log.details && <p className="text-gray-500 text-[10px]">{log.details}</p>}
                        </div>
                        <span className="text-[10px] text-gray-500 shrink-0 ml-4">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}


        {/* ===================== CLIENT PANELS ===================== */}
        {!isAdmin && (
          <>
            {/* TAB 1: SPACE CONTROL OVERVIEW */}
            {clientTab === 'workspace' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">AI Operating System Workspace</h1>
                  <p className="text-xs text-gray-400">Deploy, custom configure instructions, manage active concierges, and verify credit limits.</p>
                </div>

                {/* Credit allocation card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Credits Gauge */}
                  <div className="glass-panel p-6 rounded-2xl border border-electric-blue/35 bg-gradient-to-tr from-[#0E131F] to-transparent space-y-4 relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-electric-blue">
                      <Coins className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black">AI Credits Remaining</span>
                      <p className="text-3xl font-black text-white">{credits.remaining.toLocaleString()}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">Of {credits.monthlyTotal.toLocaleString()} monthly allocation</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2.5 bg-obsidian rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-electric-blue"
                        style={{ width: `${(credits.remaining / credits.monthlyTotal) * 100}%` }}
                      />
                    </div>

                    <button
                      onClick={handlePurchaseAdditionalCredits}
                      className="w-full py-2.5 bg-electric-blue/10 border border-electric-blue/30 text-electric-blue font-bold rounded hover:bg-electric-blue hover:text-black transition-all cursor-pointer uppercase text-[10px]"
                    >
                      Buy 20,000 Credits ($150)
                    </button>
                  </div>

                  {/* Active Agents list */}
                  <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-500 uppercase font-black">Active AI Agents</span>
                      <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold">2 RUNNING</span>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="flex justify-between p-2 bg-[#06090F] rounded border border-obsidian-border">
                        <span className="font-bold text-white">Clinical Intake Concierge</span>
                        <span className="text-emerald-400 font-bold uppercase text-[9px]">Stable</span>
                      </div>
                      <div className="flex justify-between p-2 bg-[#06090F] rounded border border-obsidian-border">
                        <span className="font-bold text-white">Cart Recovery Agent</span>
                        <span className="text-emerald-400 font-bold uppercase text-[9px]">Stable</span>
                      </div>
                    </div>
                  </div>

                  {/* System limits card */}
                  <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <span className="text-[10px] text-gray-500 uppercase font-black">Workspace Quota limits</span>
                    <div className="space-y-2 text-[11px] text-gray-400">
                      <div className="flex justify-between">
                        <span>Concurrent Chat slots:</span>
                        <span className="text-white font-bold">Unlimited (SLA Premium)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Multi-channel Integrations:</span>
                        <span className="text-white font-bold">WhatsApp, Email, Web</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Security Compliance:</span>
                        <span className="text-emerald-400 font-bold">SOC2 Sandbox Certified</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Explorer Quick Launcher CTA */}
                <div className="glass-panel p-6 rounded-2xl border border-electric-blue/20 bg-[#0E131F]/30 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-1 text-center md:text-left">
                    <h4 className="font-bold text-white uppercase text-xs flex items-center justify-center md:justify-start gap-1">
                      <Sparkles className="w-4 h-4 text-electric-blue animate-pulse" />
                      Configure custom target operations
                    </h4>
                    <p className="text-gray-400 text-[11px]">Deploy new, customized agents from our circular Rotary selection center easily.</p>
                  </div>
                  <a
                    href="#interactive-explorer"
                    className="px-4 py-2.5 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-bold uppercase text-[10px] rounded hover:scale-102 transition-all cursor-pointer"
                  >
                    Open Circular Selector
                  </a>
                </div>

                {/* Credits consumption logs */}
                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Activity className="w-4 h-4 text-indigo-400" /> Credits consumption Logs Ledger
                  </h3>
                  <div className="space-y-1 max-h-[200px] overflow-y-auto text-[11px]">
                    {credits.usageHistory.map((item, idx) => (
                      <div key={idx} className="flex justify-between p-3 bg-obsidian/45 border-b border-obsidian-border/50">
                        <div className="space-y-0.5">
                          <span className="text-white font-bold block">{item.action}</span>
                          <span className="text-gray-500 text-[9px]">{item.date}</span>
                        </div>
                        <span className="text-rose-400 font-black shrink-0">-{item.cost} Credits</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: AI AGENT MARKETPLACE */}
            {clientTab === 'marketplace' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">AI Workforce Marketplace</h1>
                  <p className="text-xs text-gray-400">Launch any of our 20 business-ready premium AI workforce nodes onto your active domains instantly.</p>
                </div>

                {/* Marketplace grid of 20 agents */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MARKETPLACE_AGENTS.map((item) => (
                    <div key={item.id} className="p-6 rounded-2xl bg-obsidian-light/40 border border-obsidian-border space-y-4 flex flex-col justify-between hover:border-electric-blue/40 transition-all">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] bg-electric-blue/10 text-electric-blue px-2 py-0.5 rounded font-black uppercase">
                            {item.category}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            item.setupStatus === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'
                          }`}>
                            {item.setupStatus}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-sm font-black text-white uppercase">{item.name}</h4>
                          <p className="text-[11px] text-gray-400 leading-relaxed mt-1">{item.desc}</p>
                        </div>

                        {/* Supported Tasks */}
                        <div className="space-y-1 pt-2">
                          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest block">Supported Actions:</span>
                          <div className="flex flex-wrap gap-1">
                            {item.tasks.map((t, idx) => (
                              <span key={idx} className="text-[9px] bg-obsidian-light px-2 py-0.5 rounded text-gray-300">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-obsidian-border/50 space-y-2.5">
                        <div className="flex justify-between items-center text-[10px] text-gray-400">
                          <span>ROI Estimate:</span>
                          <span className="text-emerald-400 font-extrabold uppercase">{item.roi}</span>
                        </div>
                        <button
                          onClick={() => {
                            addToast('Agent Deployed', `Successfully configured and deployed "${item.name}" onto your central pipeline.`, 'success');
                          }}
                          className={`w-full py-2 rounded text-xs font-bold uppercase transition-all cursor-pointer ${
                            item.setupStatus === 'Active'
                              ? 'bg-electric-blue/10 border border-electric-blue/30 text-electric-blue hover:bg-electric-blue hover:text-black'
                              : 'bg-obsidian-light border border-obsidian-border text-gray-400 hover:text-white'
                          }`}
                        >
                          {item.setupStatus === 'Active' ? 'RE-DEPLOY ENGINE' : 'LAUNCH WORKFORCE AGENT'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: AI AGENT BUILDER */}
            {clientTab === 'builder' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">AI Workforce Architect</h1>
                  <p className="text-xs text-gray-400">Write custom prompts, train specialized context datasets, configure tone values, and publish private models.</p>
                </div>

                <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-4xl space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Custom Agent Name</label>
                      <input
                        type="text"
                        value={builderConfig.name}
                        onChange={(e) => setBuilderConfig({ ...builderConfig, name: e.target.value })}
                        placeholder="e.g. Atelier Booking Assistant"
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Tonality parameter</label>
                      <select
                        value={builderConfig.tone}
                        onChange={(e) => setBuilderConfig({ ...builderConfig, tone: e.target.value as any })}
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none text-white font-bold"
                      >
                        <option value="professional">Enterprise Professional</option>
                        <option value="casual">Casual Collaborative</option>
                        <option value="assertive">Assertive Conversion Driven</option>
                      </select>
                    </div>
                  </div>

                  {/* System context instructions */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Cognitive System context & instructions</label>
                    <textarea
                      rows={4}
                      value={builderConfig.instructions}
                      onChange={(e) => setBuilderConfig({ ...builderConfig, instructions: e.target.value })}
                      placeholder="Write system instructions to align behavior..."
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white resize-none"
                    />
                  </div>

                  {/* Knowledge Upload Simulation */}
                  <div className="space-y-3.5 pt-4 border-t border-obsidian-border/50">
                    <h3 className="text-xs font-bold text-white uppercase">Upload Business Knowledge Dataset</h3>
                    <div className="p-6 bg-[#06090F] border-2 border-dashed border-obsidian-border rounded-xl text-center space-y-3">
                      <Upload className="w-8 h-8 text-electric-blue mx-auto animate-pulse" />
                      <div className="text-[11px] text-gray-400">
                        <span className="text-white font-bold">Drag & Drop PDF document</span> or browse local files. Max size 25MB.
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.txt,.json"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setBuilderConfig({ ...builderConfig, knowledgeFileName: file.name });
                            addToast('Dataset Staged', `Successfully uploaded knowledge dataset: ${file.name}`, 'success');
                          }
                        }}
                        className="hidden"
                        id="knowledge-uploader"
                      />
                      <label
                        htmlFor="knowledge-uploader"
                        className="inline-block px-4 py-2 bg-obsidian-light border border-obsidian-border text-[10px] font-bold uppercase text-white rounded cursor-pointer hover:border-electric-blue/40 transition-all"
                      >
                        Browse Files
                      </label>
                      {builderConfig.knowledgeFileName && (
                        <p className="text-[10px] text-emerald-400 font-bold">Staged File: {builderConfig.knowledgeFileName}</p>
                      )}
                    </div>
                  </div>

                  {/* Active triggers checkbox */}
                  <div className="pt-4 space-y-2.5">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Connected Integrations:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="flex items-center gap-2 p-3 bg-[#06090F] border border-obsidian-border rounded-xl cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded bg-obsidian border-0 text-electric-blue" />
                        <span>Google Calendar Sync</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-[#06090F] border border-obsidian-border rounded-xl cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded bg-obsidian border-0 text-electric-blue" />
                        <span>WhatsApp Automation Hook</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-[#06090F] border border-obsidian-border rounded-xl cursor-pointer">
                        <input type="checkbox" className="rounded bg-obsidian border-0 text-electric-blue" />
                        <span>HubSpot CRM Sync</span>
                      </label>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveBuilderConfig}
                    className="w-full py-3.5 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-black uppercase rounded-xl hover:scale-101 transition-all cursor-pointer"
                  >
                    COMPILE & PUBLISH WORKFORCE MODEL
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: REAL-TIME PREMIUM CHAT */}
            {clientTab === 'chat' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">AI Dialog Workspace</h1>
                  <p className="text-xs text-gray-400">Interact with active machine engines, execute quick suggested prompt checks, and save favorite threads.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[550px]">
                  {/* Left Chat Threads list */}
                  <div className="lg:col-span-4 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border font-bold text-[10px] text-gray-400 uppercase tracking-wider">
                      My Conversation History
                    </div>
                    <div className="flex-grow overflow-y-auto divide-y divide-obsidian-border/40">
                      {conversations.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => setActiveChatThread(c.id)}
                          className={`p-4 cursor-pointer space-y-1.5 transition-all text-xs ${
                            c.id === activeChatThread ? 'bg-electric-blue/5 border-l-2 border-electric-blue' : 'hover:bg-obsidian-light/20'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white truncate max-w-[130px]">{c.clientName}</span>
                            <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-1.5 rounded font-black">
                              LIVE
                            </span>
                          </div>
                          <p className="text-gray-400 text-[11px] truncate">{c.topic}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Chat Terminal */}
                  <div className="lg:col-span-8 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden h-full">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white">{currentChat?.clientName}</h4>
                        <p className="text-[10px] text-gray-500">{currentChat?.topic}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => currentChat && handleExportChat(currentChat)}
                          className="p-2 bg-[#06090F] border border-obsidian-border rounded text-gray-400 hover:text-white transition-colors"
                          title="Export Transcript"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs text-electric-blue bg-electric-blue/10 border border-electric-blue/20 px-2.5 py-1 rounded font-bold uppercase">
                          Channel: WEB WIDGET
                        </span>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-obsidian/30 text-xs">
                      {currentChat?.messages.map((m) => (
                        <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`p-3.5 rounded-xl max-w-[75%] leading-relaxed ${
                            m.sender === 'user'
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white'
                              : 'bg-obsidian-light border border-obsidian-border text-gray-300'
                          }`}>
                            <span className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">{m.sender}</span>
                            <p>{m.text}</p>
                          </div>
                        </div>
                      ))}

                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="p-3 bg-obsidian-light border border-obsidian-border rounded-xl flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-electric-blue animate-bounce" />
                            <span className="w-2 h-2 rounded-full bg-electric-blue animate-bounce" style={{ animationDelay: '0.2s' }} />
                            <span className="w-2 h-2 rounded-full bg-electric-blue animate-bounce" style={{ animationDelay: '0.4s' }} />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat Footer Quick Prompts */}
                    <div className="p-3 bg-obsidian border-t border-obsidian-border/50 flex gap-2">
                      <span className="text-[9px] text-gray-500 uppercase font-bold self-center">Quick Checks:</span>
                      {['What is standard SLA pricing?', 'Do you support Google calendar sync?'].map((pPrompt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setClientMessageText(pPrompt);
                            addToast('Suggested Prompt Staged', 'Click send to execute.', 'info');
                          }}
                          className="px-2.5 py-1 bg-obsidian-light hover:border-electric-blue/40 border border-obsidian-border text-[9px] text-gray-300 rounded transition-colors"
                        >
                          {pPrompt}
                        </button>
                      ))}
                    </div>

                    {/* Input Block */}
                    <div className="p-4 bg-obsidian-light border-t border-obsidian-border flex gap-3">
                      <input
                        type="text"
                        placeholder="Type message block..."
                        value={clientMessageText}
                        onChange={(e) => setClientMessageText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendClientMessage()}
                        className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                      <button
                        onClick={handleSendClientMessage}
                        className="p-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-bold rounded-lg hover:scale-103 transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-black" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: AI USAGE ANALYTICS */}
            {clientTab === 'analytics' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight font-black">AI Usage Analytics Dashboard</h1>
                  <p className="text-xs text-gray-400">Analyze cumulative automated dialog counts, average SLA response speeds, and labor productivity boosts.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* stat 1 */}
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border space-y-3">
                    <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Completed AI Dialogs</span>
                    <p className="text-3xl font-black text-white">45,102</p>
                    <div className="h-1 bg-obsidian rounded-full overflow-hidden">
                      <div className="h-full bg-electric-blue w-[85%]" />
                    </div>
                  </div>

                  {/* stat 2 */}
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border space-y-3">
                    <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Average Model Latency</span>
                    <p className="text-3xl font-black text-emerald-400">0.82 seconds</p>
                    <span className="text-[10px] text-gray-400">99.98% Accuracy Standard</span>
                  </div>

                  {/* stat 3 */}
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border space-y-3">
                    <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Productivity Booster Uplift</span>
                    <p className="text-3xl font-black text-white">12.5x ROI</p>
                    <span className="text-[10px] text-gray-400">Equivalent to 4 Full-Time Employees</span>
                  </div>
                </div>

                {/* Automation rates chart */}
                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                  <h3 className="text-xs font-black text-white uppercase">Weekly Autonomous Dialog Load Distribution</h3>
                  <div className="h-32 flex items-end justify-between gap-1 pt-4">
                    {[
                      { day: 'Mon', count: '1,240 runs', h: '35%' },
                      { day: 'Tue', count: '1,890 runs', h: '55%' },
                      { day: 'Wed', count: '2,102 runs', h: '65%' },
                      { day: 'Thu', count: '2,510 runs', h: '75%' },
                      { day: 'Fri', count: '3,102 runs', h: '95%' },
                      { day: 'Sat', count: '450 runs', h: '20%' },
                      { day: 'Sun', count: '1,102 runs', h: '45%' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                        <div className="w-full bg-indigo-600 rounded-t" style={{ height: item.h }} title={item.count} />
                        <span className="text-[9px] text-gray-500">{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: DEVELOPER KEYS */}
            {clientTab === 'developer-keys' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">API Access Keys</h1>
                  <p className="text-xs text-gray-400">Establish secure OAuth configurations, create key credentials, and route leads immediately.</p>
                </div>

                <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-3xl space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-white uppercase">Issue API Key Credentials</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        placeholder="e.g. Production Lead-Intake Hub"
                        value={keyNameInput}
                        onChange={(e) => setKeyNameInput(e.target.value)}
                        className="flex-grow bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-white"
                      />
                      <button
                        onClick={handleCreateApiKey}
                        className="px-6 py-2.5 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold uppercase rounded cursor-pointer"
                      >
                        Generate key
                      </button>
                    </div>
                  </div>

                  {/* Keys list */}
                  <div className="pt-6 border-t border-obsidian-border/50 space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase">Active API Credentials Ledger</h4>
                    <div className="space-y-3">
                      {apiKeys.map((k) => (
                        <div key={k.key} className="p-3.5 bg-obsidian border border-obsidian-border rounded-xl flex items-center justify-between text-xs">
                          <div className="space-y-0.5">
                            <span className="font-extrabold text-white block">{k.name}</span>
                            <code className="text-[10px] text-electric-blue font-mono">
                              {k.status === 'revoked' ? '••••••••••••••••' : k.key}
                            </code>
                          </div>

                          <div className="flex items-center gap-4 text-[10px]">
                            <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                              k.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                            }`}>
                              {k.status}
                            </span>
                            {k.status === 'active' && (
                              <button
                                onClick={() => handleRevokeApiKey(k.key)}
                                className="text-red-400 hover:underline uppercase font-bold"
                              >
                                Revoke
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: BILLING & STRIPE MODAL */}
            {clientTab === 'billing' && (
              <div className="space-y-8 animate-fade-in text-xs">
                <div>
                  <h1 className="text-2xl font-black text-white uppercase tracking-tight">Billing & Invoices ledger</h1>
                  <p className="text-xs text-gray-400">Modify subscription plans, review downloadable paid receipts, and manage discount coupons.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Current subscription details */}
                  <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-obsidian-border space-y-6">
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Active subscription Plan</span>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-black text-white">Premium SLA Package</h3>
                        <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                          Active contract
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                        <span className="text-[9px] text-gray-500 uppercase font-bold">Monthly Charge Rate</span>
                        <p className="text-lg font-bold text-white">$2,500 / mo</p>
                      </div>
                      <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                        <span className="text-[9px] text-gray-500 uppercase font-bold">Next Charge Date</span>
                        <p className="text-lg font-bold text-white">August 27, 2026</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-obsidian-border/50 space-y-3">
                      <h4 className="text-xs font-bold text-white uppercase">Upgrade Node Subscription SLA</h4>
                      <div className="flex flex-wrap gap-2.5">
                        {['Standard', 'Premium', 'Enterprise', 'Custom'].map((p) => (
                          <button
                            key={p}
                            onClick={() => {
                              setSelectedCheckoutPlan(p as any);
                              setShowCheckoutModal(true);
                            }}
                            className={`flex-1 py-3 border rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                              p === 'Premium'
                                ? 'bg-electric-blue/10 border-electric-blue text-electric-blue'
                                : 'bg-[#06090F] border-obsidian-border text-gray-400 hover:text-white'
                            }`}
                          >
                            Upgrade to {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Payment history */}
                  <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Paid Invoices Ledger</h3>
                      <div className="space-y-3 max-h-[220px] overflow-y-auto">
                        {invoices.map((inv) => (
                          <div key={inv.id} className="p-3 bg-obsidian rounded-xl border border-obsidian-border flex items-center justify-between text-xs">
                            <div className="space-y-0.5">
                              <span className="font-bold text-white block">{inv.plan}</span>
                              <span className="text-[9px] text-gray-500">Paid: {new Date(inv.date).toLocaleDateString()}</span>
                            </div>

                            <div className="text-right space-y-1">
                              <span className="font-bold text-emerald-400 block">${inv.amount}</span>
                              <button
                                onClick={() => {
                                  // PDF Download simulation
                                  const invoiceText = `
GROWTHAI AGENTS PLATFORM
INVOICE RECORD ID: ${inv.id}
======================================
CLIENT COMPANY: ${currentUser.company}
ITEM DESCRIPTION: ${inv.plan}
TOTAL AMOUNT PAID: $${inv.amount}
CARD DETAILS: ${inv.cardBrand} (last 4: ${inv.last4})
TRANSACTION STATUS: paid
======================================
SLA GUARANTEE COMPLIANT SECURED SANDBOX
                                  `.trim();
                                  const blob = new Blob([invoiceText], { type: 'text/plain' });
                                  const url = window.URL.createObjectURL(blob);
                                  const a = document.createElement('a');
                                  a.setAttribute('href', url);
                                  a.setAttribute('download', `GrowthAI-Invoice-${inv.id}.txt`);
                                  a.click();
                                  addToast('Invoice Downloaded', `Saved invoice record ${inv.id} successfully.`, 'success');
                                }}
                                className="text-[9px] text-gray-400 hover:text-white underline flex items-center gap-1 uppercase font-bold"
                              >
                                <Download className="w-3 h-3 text-electric-blue" /> Download txt
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#06090F] p-3 rounded border border-obsidian-border/50 text-[10px] text-gray-500 text-center">
                      🔐 Payments secured under SOC2 continuous audit sandboxes.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* SECURE STRIPE CHECKOUT MODAL OVERLAY */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 text-xs text-white">
          <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-electric-blue/35 relative space-y-6 animate-scale-up">
            <div className="text-center space-y-1.5">
              <span className="text-[10px] bg-electric-blue/10 text-electric-blue px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-electric-blue/20">
                Stripe Premium Node Gateway
              </span>
              <h3 className="text-lg font-black uppercase tracking-wider">Checkout Premium Plan Upgrade</h3>
              <p className="text-xs text-gray-400">
                Update payment instructions to provision standard cognitive billing allocations.
              </p>
            </div>

            {paymentSuccess ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <Check className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-bold text-white text-xs uppercase">Payment Certified Successfully</h4>
                <p className="text-[10px] text-gray-500">Invoice successfully staged into local paid ledger accounts.</p>
              </div>
            ) : (
              <form onSubmit={handleStripeCheckout} className="space-y-4">
                {/* Charge Rate and coupon */}
                <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 uppercase font-bold text-[10px]">Monthly Base Cost</span>
                    <span className="text-sm font-black text-white">
                      {selectedCheckoutPlan === 'Standard' ? '$1,500' : selectedCheckoutPlan === 'Premium' ? '$2,500' : selectedCheckoutPlan === 'Custom' ? '$5,000' : '$25,000'}
                    </span>
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex justify-between items-center text-emerald-400 text-[10px] font-bold border-t border-obsidian-border/40 pt-2">
                      <span>Applied Code Discount ({appliedDiscount}% Off):</span>
                      <span>
                        -${Math.round((selectedCheckoutPlan === 'Standard' ? 1500 : selectedCheckoutPlan === 'Premium' ? 2500 : selectedCheckoutPlan === 'Custom' ? 5000 : 25000) * appliedDiscount / 100)}
                      </span>
                    </div>
                  )}

                  {appliedDiscount > 0 && (
                    <div className="flex justify-between items-center text-white text-xs font-black border-t border-obsidian-border/40 pt-2">
                      <span>Stripe Checkout Total:</span>
                      <span className="text-electric-blue">
                        ${Math.round((selectedCheckoutPlan === 'Standard' ? 1500 : selectedCheckoutPlan === 'Premium' ? 2500 : selectedCheckoutPlan === 'Custom' ? 5000 : 25000) * (1 - appliedDiscount / 100))}
                      </span>
                    </div>
                  )}
                </div>

                {/* Coupon Code Input */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Promo / Discount Coupon</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. GROWTH30"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-[#06090F] border border-obsidian-border rounded px-3 py-2 text-white text-xs uppercase focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 bg-obsidian-light border border-obsidian-border rounded text-[10px] font-bold uppercase hover:text-electric-blue"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={cardForm.name}
                    onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-white"
                  />
                </div>

                {/* Card Number */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Card Number</label>
                  <input
                    type="text"
                    required
                    maxLength={16}
                    value={cardForm.number}
                    onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                    placeholder="4242 4242 4242 4242"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-white"
                  />
                </div>

                {/* Exp / CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">MMYY</label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={cardForm.expiry}
                      onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                      placeholder="1228"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">CVC</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      value={cardForm.cvc}
                      onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                      placeholder="•••"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded px-3 py-2.5 text-white"
                    />
                  </div>
                </div>

                {/* Submit actions */}
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    disabled={isProcessingPayment}
                    className="flex-grow py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold uppercase text-xs rounded hover:scale-101 disabled:opacity-45 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isProcessingPayment ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        PROCESSING SECURE CHARGE...
                      </>
                    ) : (
                      `SECURELY PAY AND INITIALIZE`
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCheckoutModal(false)}
                    className="px-4 py-3 bg-obsidian-light border border-obsidian-border text-white rounded font-bold uppercase text-[10px] hover:text-red-400"
                  >
                    Close
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
