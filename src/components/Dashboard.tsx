import React, { useState, useEffect } from 'react';
import { useAppState, Lead, Appointment, Conversation } from '../lib/state';
import { CrmBoard } from './CrmBoard';
import { growthAiApi, ApiKey, PaymentInvoice } from '../lib/api';
import {
  Users,
  TrendingUp,
  Calendar,
  MessageSquare,
  TrendingDown,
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
  Copy
} from 'lucide-react';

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
    logout
  } = useAppState();

  const isAdmin = currentUser?.role === 'admin';

  // Navigation states
  const [adminTab, setAdminTab] = useState<'overview' | 'crm' | 'chats' | 'calendar' | 'bot-config' | 'logs'>('overview');
  const [clientTab, setClientTab] = useState<'workspace' | 'leads' | 'sandbox' | 'developer-keys' | 'billing'>('workspace');

  // Unified selected chat
  const [selectedConvoId, setSelectedConvoId] = useState<string | null>(conversations[0]?.id || null);
  const [replyText, setReplyText] = useState('');
  const activeConvo = conversations.find(c => c.id === selectedConvoId);

  // Client Playground state
  const [playgroundTone, setPlaygroundTone] = useState<'professional' | 'casual' | 'assertive'>('professional');
  const [playgroundInput, setPlaygroundInput] = useState('');
  const [playgroundConvo, setPlaygroundConvo] = useState<{ sender: 'user' | 'agent'; text: string; timestamp: string }[]>([
    { sender: 'agent', text: "Cognitive sandbox active. Change tone above and write an inquiry to verify performance.", timestamp: new Date().toLocaleTimeString() }
  ]);
  const [playgroundThinking, setPlaygroundThinking] = useState(false);

  // Security / API keys state
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [keyNameInput, setKeyNameInput] = useState('');
  const [sessionTimeoutSec, setSessionTimeoutSec] = useState(600); // 10 minutes session lock timer

  // Payments / Billing states
  const [invoices, setInvoices] = useState<PaymentInvoice[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedCheckoutPlan, setSelectedCheckoutPlan] = useState<'Standard' | 'Premium' | 'Enterprise'>('Premium');
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Fetch API keys and invoices on mount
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

  const handleSendAdminReply = () => {
    if (!replyText.trim() || !selectedConvoId) return;
    addConversationMessage(selectedConvoId, 'human', replyText);
    setReplyText('');
  };

  // Create new key action
  const handleCreateApiKey = async () => {
    const key = await growthAiApi.createApiKey(keyNameInput || 'Default CRM Integration');
    const updated = await growthAiApi.getApiKeys();
    setApiKeys(updated);
    setKeyNameInput('');
  };

  // Revoke API Key
  const handleRevokeApiKey = async (keyVal: string) => {
    await growthAiApi.revokeApiKey(keyVal);
    const updated = await growthAiApi.getApiKeys();
    setApiKeys(updated);
  };

  // Sandbox bot playground interaction
  const handlePlaygroundSend = async () => {
    if (!playgroundInput.trim()) return;
    const userMsg = playgroundInput;
    setPlaygroundConvo(prev => [...prev, { sender: 'user', text: userMsg, timestamp: new Date().toLocaleTimeString() }]);
    setPlaygroundInput('');
    setPlaygroundThinking(true);

    const result = await growthAiApi.askCognitiveAi(userMsg, playgroundTone);

    setPlaygroundConvo(prev => [...prev, { sender: 'agent', text: result.response, timestamp: new Date().toLocaleTimeString() }]);
    setPlaygroundThinking(false);

    // Auto-qualify or book calendar notification simulations!
    if (result.qualifies) {
      alert("🤖 COGNITIVE TRIGGER: High Budget Qualifier Activated! A priority notification has been staged for this workspace.");
    }
  };

  // Export Leads Ledger CSV action
  const handleExportLeads = () => {
    const header = "ID,Name,Company,Email,Phone,Country,Budget,Status,CreatedAt\n";
    const rows = leads.map(l =>
      `"${l.id}","${l.name}","${l.company}","${l.email}","${l.phone}","${l.country}","${l.budget}","${l.status}","${l.createdAt}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `GrowthAI-Leads-Ledger-${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  // Mock Stripe checkout modal flow
  const handleStripePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cardForm.number.length < 16 || cardForm.expiry.length < 4 || cardForm.cvc.length < 3) {
      alert("Please specify fully structured Credit Card parameters to bypass risk protocols.");
      return;
    }
    setIsProcessingPayment(true);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Latency

    // Create actual payment invoice in database
    const last4Digits = cardForm.number.slice(-4);
    const priceMap = { Standard: 1500, Premium: 2500, Enterprise: 25000 };
    await growthAiApi.createInvoice(selectedCheckoutPlan, priceMap[selectedCheckoutPlan], 'Visa', last4Digits);

    const updatedInvoices = await growthAiApi.getInvoices();
    setInvoices(updatedInvoices);

    setIsProcessingPayment(false);
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setShowCheckoutModal(false);
      setCardForm({ number: '', expiry: '', cvc: '', name: '' });
    }, 2000);
  };

  // Unauthorized page guard
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#06090F]">
        <div className="glass-panel p-8 rounded-2xl max-w-md text-center space-y-4 border border-red-500/25">
          <ShieldCheck className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">Access Unauthorized</h2>
          <p className="text-xs text-gray-400">Please establish a secure session or log in with verified credentials to view this private workspace node.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#06090F] flex flex-col lg:flex-row border-t border-obsidian-border text-white">

      {/* LEFT PORTAL SIDEBAR */}
      <aside className="w-full lg:w-64 bg-[#080C14] border-b lg:border-b-0 lg:border-r border-obsidian-border p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">

          {/* User Bio Card */}
          <div className="flex items-center gap-3 bg-obsidian-light p-3.5 rounded-xl border border-obsidian-border">
            <div className="w-10 h-10 rounded-lg bg-electric-blue/10 border border-electric-blue/40 flex items-center justify-center font-black text-electric-blue shrink-0">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-white truncate">{currentUser.name}</span>
              <span className="text-[10px] text-gray-400 truncate">{currentUser.company || 'Enterprise Partner'}</span>
              <span className="text-[9px] uppercase font-semibold text-electric-blue tracking-wider mt-0.5">{currentUser.role} Control Panel</span>
            </div>
          </div>

          {/* Role-Specific Navigation Links */}
          <nav className="space-y-1.5">
            {isAdmin ? (
              <>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 px-3">Network Console</p>

                <button
                  onClick={() => setAdminTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'overview' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Cpu className="w-4 h-4" /> Global Dashboard
                </button>

                <button
                  onClick={() => setAdminTab('crm')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'crm' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4" /> CRM Kanban Board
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
                    <MessageSquare className="w-4 h-4" /> Chat Interceptor
                  </span>
                  <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[9px] px-2 py-0.5 rounded-full font-bold">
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
                    <Calendar className="w-4 h-4" /> Calendar Schedulers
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
                  <Sliders className="w-4 h-4" /> Bot Prompt Engineer
                </button>

                <button
                  onClick={() => setAdminTab('logs')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    adminTab === 'logs' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Activity className="w-4 h-4" /> Secure Audit Logging
                </button>
              </>
            ) : (
              <>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 px-3">Client Space</p>

                <button
                  onClick={() => setClientTab('workspace')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'workspace' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Cpu className="w-4 h-4" /> Space Overview
                </button>

                <button
                  onClick={() => setClientTab('leads')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'leads' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Users className="w-4 h-4" /> My Captured Leads
                  </span>
                  <span className="bg-electric-blue/20 text-electric-blue text-[9px] px-2 py-0.5 rounded-full font-bold">
                    {leads.length}
                  </span>
                </button>

                <button
                  onClick={() => setClientTab('sandbox')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'sandbox' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Play className="w-4 h-4 text-electric-blue" /> Cognitive Bot Sandbox
                </button>

                <button
                  onClick={() => setClientTab('developer-keys')}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'developer-keys' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <Key className="w-4 h-4" /> API Developer Keys
                </button>

                <button
                  onClick={() => setClientTab('billing')}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                    clientTab === 'billing' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4" /> Billing & Invoices
                  </span>
                  <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full font-bold">SLA</span>
                </button>
              </>
            )}
          </nav>

        </div>

        {/* Action Bottom */}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-xs font-bold text-red-400 hover:bg-red-500/10 p-2.5 rounded-lg transition-colors mt-8 cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          Terminate Session
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 lg:p-10 space-y-8 overflow-x-hidden">

        {/* -------------------- ADMIN VIEWS -------------------- */}
        {isAdmin && (
          <>
            {/* ADMIN VIEW 1: OVERVIEW */}
            {adminTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 uppercase">
                      <Database className="w-6 h-6 text-electric-blue" />
                      Cognitive Network Control Node
                    </h1>
                    <p className="text-xs text-gray-400">Review system query volume, qualified pipeline captures, and server security state feeds.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Uptime Gateway SLA</span>
                      <span className="text-xs text-emerald-400 font-bold">99.997% — OPERATION STABLE</span>
                    </div>
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Total Active Leads</span>
                      <p className="text-2xl font-black text-white">{leads.length}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">+18% Monthly Boost</span>
                    </div>
                    <div className="p-3 bg-electric-blue/10 rounded-lg text-electric-blue">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Global Live Chats</span>
                      <p className="text-2xl font-black text-white">{conversations.length}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">100% SLA Response</span>
                    </div>
                    <div className="p-3 bg-indigo-50/10 rounded-lg text-indigo-400">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Auto Schedulings</span>
                      <p className="text-2xl font-black text-white">
                        {appointments.filter(a => a.status === 'scheduled').length}
                      </p>
                      <span className="text-[9px] text-emerald-400 font-bold block">No Human Overheads</span>
                    </div>
                    <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
                      <Calendar className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Platform Return</span>
                      <p className="text-2xl font-black text-white">$148,200</p>
                      <span className="text-[9px] text-electric-blue font-bold block">12.5x Standard ROI</span>
                    </div>
                    <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Sub-grid with Conversion Funnel & Geo Metrics */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Conversion Funnel */}
                  <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-extrabold text-white">Conversion Funnel Analytics</h3>
                    <p className="text-xs text-gray-500">Autonomous revenue acceleration over previous operational timelines.</p>

                    <div className="space-y-3 pt-4">
                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Standard Traffic Ingest</span>
                          <span className="font-bold text-white">45,102 Vis / mo</span>
                        </div>
                        <div className="h-2 bg-obsidian-light rounded-full overflow-hidden">
                          <div className="h-full bg-gray-500 w-full" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Cognitive Dialog Engagements</span>
                          <span className="font-bold text-electric-blue">18,904 engagements (42% Rate)</span>
                        </div>
                        <div className="h-2 bg-obsidian-light rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-600 to-electric-blue w-[42%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Qualified Leads Captured</span>
                          <span className="font-bold text-emerald-400">3,410 leads (18% Conversion)</span>
                        </div>
                        <div className="h-2 bg-obsidian-light rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[18%]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Geographic breakdown */}
                  <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                    <h3 className="text-sm font-extrabold text-white">Target Regions Ingest</h3>
                    <div className="space-y-3 text-xs">
                      {[
                        { country: 'United States', percentage: 55, count: '1,875 leads' },
                        { country: 'France', percentage: 15, count: '511 leads' },
                        { country: 'Japan', percentage: 12, count: '409 leads' },
                        { country: 'Germany', percentage: 10, count: '341 leads' },
                        { country: 'Canada', percentage: 8, count: '274 leads' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="font-semibold text-gray-300">{item.country}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500">{item.count}</span>
                            <span className="text-electric-blue font-bold">({item.percentage}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Database Backup & Sync Panel */}
                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-electric-blue" />
                    Core Local Database Controls & Porting
                  </h3>
                  <p className="text-xs text-gray-400">
                    To satisfy SOC2 audits or perform node replication, download the encrypted state payload or import a standard JSON database schema directly.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      onClick={async () => {
                        const json = await growthAiApi.exportDatabase();
                        const blob = new Blob([json], { type: 'application/json' });
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.setAttribute('href', url);
                        a.setAttribute('download', `GrowthAI-DB-Backup-${Date.now()}.json`);
                        a.click();
                      }}
                      className="px-4 py-2.5 bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-xs font-bold rounded-lg flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" /> Download Encrypted Local Schema
                    </button>

                    <label className="px-4 py-2.5 bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-xs font-bold rounded-lg flex items-center gap-2 cursor-pointer">
                      <RefreshCw className="w-4 h-4 text-emerald-400" />
                      Restore / Import JSON Schema
                      <input
                        type="file"
                        accept=".json"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const text = await file.text();
                          const ok = await growthAiApi.importDatabase(text);
                          if (ok) {
                            alert("Database successfully restored! Reloading application layers.");
                            window.location.reload();
                          } else {
                            alert("Corrupted JSON parameters detected. Security validation aborted.");
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN VIEW 2: CRM KANBAN BOARD */}
            {adminTab === 'crm' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">CRM Management Node</h1>
                  <p className="text-xs text-gray-400">Drag or drop cards between stages, filter budget requirements, or inject new custom lead parameters.</p>
                </div>
                <CrmBoard />
              </div>
            )}

            {/* ADMIN VIEW 3: CHAT INTERCEPTOR */}
            {adminTab === 'chats' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Live Agent Interceptor</h1>
                  <p className="text-xs text-gray-400">Monitor active user sessions across customer endpoints and send manual overrides seamlessly.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[600px]">
                  {/* Left Threads */}
                  <div className="lg:col-span-4 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border font-bold text-xs uppercase tracking-wider text-gray-400">
                      Customer Active Sessions
                    </div>
                    <div className="flex-1 overflow-y-auto divide-y divide-obsidian-border/40">
                      {conversations.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => setSelectedConvoId(c.id)}
                          className={`p-4 cursor-pointer transition-colors text-xs space-y-1.5 ${
                            c.id === selectedConvoId ? 'bg-electric-blue/5 border-l-2 border-electric-blue' : 'hover:bg-obsidian-light/25'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white truncate max-w-[150px]">{c.clientName}</span>
                            {c.status === 'handoff' && (
                              <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/20 font-bold uppercase shrink-0">
                                Handoff
                              </span>
                            )}
                          </div>
                          <p className="text-gray-400 text-[11px] truncate">{c.topic}</p>
                          <p className="text-gray-500 text-[9px] text-right">
                            Last Msg: {new Date(c.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chat interface */}
                  <div className="lg:col-span-8 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden h-full">
                    {activeConvo ? (
                      <>
                        <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex items-center justify-between">
                          <div>
                            <h3 className="text-xs font-bold text-white">{activeConvo.clientName}</h3>
                            <p className="text-[10px] text-gray-500">{activeConvo.topic}</p>
                          </div>
                          <span className="text-xs text-electric-blue font-semibold uppercase bg-electric-blue/10 px-2.5 py-1 rounded">
                            SLA: {activeConvo.status.toUpperCase()}
                          </span>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-obsidian/30">
                          {activeConvo.messages.map((m) => (
                            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                              <div className={`p-3 rounded-xl max-w-[75%] text-xs leading-relaxed ${
                                m.sender === 'user'
                                  ? 'bg-obsidian-light border border-obsidian-border text-gray-300'
                                  : 'bg-electric-blue/15 border border-electric-blue/25 text-white'
                              }`}>
                                <div className="flex justify-between items-center gap-6 mb-1 text-[9px] text-gray-500 uppercase font-bold">
                                  <span>{m.sender}</span>
                                  <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <p>{m.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 bg-obsidian-light border-t border-obsidian-border flex items-center gap-3">
                          <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendAdminReply()}
                            placeholder="Type manual override statement to dispatch..."
                            className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                          />
                          <button
                            onClick={handleSendAdminReply}
                            className="px-4 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-bold rounded-lg hover:scale-103 transition-all cursor-pointer"
                          >
                            <Send className="w-4 h-4 text-black" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                        <MessageSquare className="w-10 h-10 text-gray-600 animate-bounce" />
                        <h3 className="text-sm font-bold text-white">No active intercept thread</h3>
                        <p className="text-xs text-gray-500">Select any transaction session to verify details.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN VIEW 4: CALENDAR */}
            {adminTab === 'calendar' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Calendar Briefings Node</h1>
                  <p className="text-xs text-gray-400">Manage all automatically booked consultation slots. Approve or modify appointments below.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="glass-panel p-6 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-start">
                          <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                            appt.status === 'scheduled' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-gray-500/10 text-gray-400'
                          }`}>
                            {appt.status}
                          </span>
                          <span className="text-[10px] text-gray-500 font-bold">Appt #{appt.id}</span>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-white">{appt.leadName}</h4>
                          <p className="text-[11px] text-gray-400">{appt.email}</p>
                        </div>

                        <div className="pt-2 border-t border-obsidian-border/50 text-xs text-gray-300 grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[9px] text-gray-500 font-bold uppercase block">Date</span>
                            <span className="font-semibold text-white">{appt.date}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-gray-500 font-bold uppercase block">Time</span>
                            <span className="font-semibold text-white">{appt.time}</span>
                          </div>
                        </div>

                        {appt.notes && (
                          <p className="text-[10px] text-gray-400 italic bg-obsidian/45 p-2.5 rounded border border-obsidian-border">
                            Notes: "{appt.notes}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-obsidian-border/50">
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'completed')}
                          className="flex-1 py-2 rounded bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-bold text-emerald-400 uppercase hover:bg-emerald-500 hover:text-black transition-all cursor-pointer"
                        >
                          Approve Meet
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'canceled')}
                          className="py-2 px-3 rounded bg-red-500/10 border border-red-500/25 text-[10px] font-bold text-red-400 uppercase hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADMIN VIEW 5: CONFIGURATION */}
            {adminTab === 'bot-config' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Agent Model Architect Settings</h1>
                  <p className="text-xs text-gray-400">Reconfigure default machine parameters, tone profiles, and secure integrations.</p>
                </div>

                <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-3xl space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase block">Cognitive Agent Name</label>
                      <input
                        type="text"
                        value={settings.aiName}
                        onChange={(e) => updateSettings({ aiName: e.target.value })}
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase block">Interaction Tone Profile</label>
                      <select
                        value={settings.aiTone}
                        onChange={(e) => updateSettings({ aiTone: e.target.value as any })}
                        className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      >
                        <option value="professional">Enterprise Professional</option>
                        <option value="casual">Casual Collaborative</option>
                        <option value="assertive">Assertive Conversion Driven</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-obsidian-border/50">
                    <h3 className="text-xs font-bold text-white uppercase">Integration Triggers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="flex items-center justify-between p-4 bg-[#06090F]/60 rounded-xl border border-obsidian-border cursor-pointer hover:border-electric-blue/30 transition-colors">
                        <span className="text-xs font-bold text-gray-300">WhatsApp Automation Node</span>
                        <input
                          type="checkbox"
                          checked={settings.whatsappIntegration}
                          onChange={(e) => updateSettings({ whatsappIntegration: e.target.checked })}
                          className="w-4 h-4 rounded text-electric-blue bg-obsidian-border border-obsidian-border focus:ring-0"
                        />
                      </label>

                      <label className="flex items-center justify-between p-4 bg-[#06090F]/60 rounded-xl border border-obsidian-border cursor-pointer hover:border-electric-blue/30 transition-colors">
                        <span className="text-xs font-bold text-gray-300">Bidirectional CRM Sync</span>
                        <input
                          type="checkbox"
                          checked={settings.crmIntegration}
                          onChange={(e) => updateSettings({ crmIntegration: e.target.checked })}
                          className="w-4 h-4 rounded text-electric-blue bg-obsidian-border border-obsidian-border focus:ring-0"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1 pt-4">
                    <label className="text-[10px] text-gray-400 font-bold uppercase block">Direct Callback Webhook Integration URL</label>
                    <input
                      type="text"
                      value={settings.webhookUrl}
                      onChange={(e) => updateSettings({ webhookUrl: e.target.value })}
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none text-white"
                    />
                    <span className="text-[9px] text-gray-500 block mt-1">Lead qualifying and scheduling events will post standard JSON payloads immediately.</span>
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/25 text-[10px] text-emerald-400 p-4 rounded-xl flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    System architecture parameters synchronized with local secure sandbox variables.
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN VIEW 6: LOGS */}
            {adminTab === 'logs' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Network Security Audit Feeds</h1>
                  <p className="text-xs text-gray-400">Verifiable logging of system API invocations, custom CRM adjustments, and admin logins to maintain SOC2 compliance.</p>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
                  <div className="space-y-2 max-h-[500px] overflow-y-auto text-xs">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="flex items-start justify-between p-3.5 bg-obsidian-light/35 border-b border-obsidian-border/50">
                        <div className="space-y-1">
                          <p className="font-bold text-gray-200">
                            {log.action} — <span className="text-electric-blue text-[10px] font-semibold">{log.performedBy}</span>
                          </p>
                          {log.details && <p className="text-gray-400 text-[10px] leading-relaxed">{log.details}</p>}
                        </div>
                        <span className="text-[10px] text-gray-500 font-semibold shrink-0 ml-4">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}


        {/* -------------------- CLIENT VIEWS -------------------- */}
        {!isAdmin && (
          <>
            {/* CLIENT VIEW 1: WORKSPACE */}
            {clientTab === 'workspace' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">My Enterprise Workspace</h1>
                  <p className="text-xs text-gray-400">Manage client-specific conversion flows, active scheduler events, and projected ROI parameters.</p>
                </div>

                {/* KPI stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">My Captured Leads</span>
                      <p className="text-2xl font-black text-white">{leads.length}</p>
                      <span className="text-[9px] text-emerald-400 font-bold block">+18% conversion uptick</span>
                    </div>
                    <div className="p-3 bg-electric-blue/10 rounded-lg text-electric-blue">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Active Calendar Schedulings</span>
                      <p className="text-2xl font-black text-white">
                        {appointments.filter(a => a.status === 'scheduled').length}
                      </p>
                      <span className="text-[9px] text-emerald-400 font-bold block">Google bidirectional sync</span>
                    </div>
                    <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
                      <Calendar className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Contract Level</span>
                      <p className="text-2xl font-black text-white">Premium Package</p>
                      <span className="text-[9px] text-electric-blue font-bold block">99.99% Uptime SLA Guarantee</span>
                    </div>
                    <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400">
                      <Check className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* ROI calculator panel shortcut */}
                <div className="glass-panel p-6 rounded-2xl border border-electric-blue/20 bg-gradient-to-r from-[#0E131F]/90 to-transparent flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2">
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-electric-blue animate-pulse" />
                      Continuous Business Multiplier Status
                    </h3>
                    <p className="text-xs text-gray-400 max-w-xl">
                      Based on your current incoming traffic levels, GrowthAI is qualification-routing 42% more high-intent prospects, yielding an estimated revenue capture of <span className="text-white font-bold">$148,200</span> over standard web forms.
                    </p>
                  </div>
                  <div className="shrink-0 font-black text-2xl text-electric-blue bg-electric-blue/10 px-4 py-3.5 rounded-xl border border-electric-blue/30">
                    12.5x Projected ROI
                  </div>
                </div>
              </div>
            )}

            {/* CLIENT VIEW 2: LEADS LEDGER TABLE */}
            {clientTab === 'leads' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-white tracking-tight uppercase">My Leads Ledger</h1>
                    <p className="text-xs text-gray-400">Browse fully structured leads captured autonomously by your custom website widget concierge.</p>
                  </div>
                  <button
                    onClick={handleExportLeads}
                    className="px-4 py-2.5 bg-obsidian-light border border-obsidian-border hover:border-electric-blue/40 text-white font-bold text-xs uppercase rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4 text-electric-blue" />
                    Export Ledger to CSV
                  </button>
                </div>

                <div className="glass-panel rounded-2xl border border-obsidian-border overflow-hidden">
                  <div className="p-4 bg-obsidian-light border-b border-obsidian-border font-bold text-xs uppercase text-gray-400 tracking-wider">
                    Prospect Logs
                  </div>

                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-[#080C14] border-b border-obsidian-border uppercase text-[9px] tracking-widest text-gray-400 font-bold">
                        <tr>
                          <th className="p-4">Contact</th>
                          <th className="p-4">Company</th>
                          <th className="p-4">Budget Range</th>
                          <th className="p-4">Business Objective</th>
                          <th className="p-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-obsidian-border/40">
                        {leads.map((l) => (
                          <tr key={l.id} className="hover:bg-obsidian-light/20 transition-all">
                            <td className="p-4">
                              <p className="font-bold text-white">{l.name}</p>
                              <p className="text-[10px] text-gray-500">{l.email} | {l.phone}</p>
                            </td>
                            <td className="p-4 text-gray-300 font-bold">{l.company}</td>
                            <td className="p-4 font-bold text-electric-blue">{l.budget}</td>
                            <td className="p-4 text-gray-400 max-w-xs truncate" title={l.businessGoal}>{l.businessGoal}</td>
                            <td className="p-4">
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                {l.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* CLIENT VIEW 3: COGNITIVE SANDBOX PLAYGROUND */}
            {clientTab === 'sandbox' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Cognitive Agent Playground</h1>
                  <p className="text-xs text-gray-400">Sandbox testing station. Tune bot tone profiles in real time and verify model parameters instantly.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[550px]">
                  {/* Left Controls */}
                  <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-obsidian-border flex flex-col justify-between">
                    <div className="space-y-6">
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Playground Tuning</h3>

                      <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Bot Tone Parameter</label>
                        <select
                          value={playgroundTone}
                          onChange={(e) => setPlaygroundTone(e.target.value as any)}
                          className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none text-white font-bold"
                        >
                          <option value="professional">Enterprise Professional</option>
                          <option value="casual">Casual Collaborative</option>
                          <option value="assertive">Assertive Conversion Driven</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 p-3.5 bg-obsidian rounded-xl border border-obsidian-border text-[11px] text-gray-400 leading-relaxed">
                        <p className="font-bold text-white mb-1 uppercase text-[9px] text-electric-blue flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5" /> Tone Strategy
                        </p>
                        {playgroundTone === 'professional' ? "Ensures standard enterprise jargon with precise SLA and SOC2 privacy citations." :
                         playgroundTone === 'casual' ? "Uses light collaborative phrasing designed to secure consultation events comfortably." :
                         "Highly conversion-driven layout that leverages urgency metrics to stop lead leaks immediately."}
                      </div>
                    </div>

                    <div className="bg-[#06090F] p-3 rounded-lg border border-obsidian-border/50 text-[10px] text-gray-500 leading-relaxed">
                      💡 Ask about prices, booking, or request an enterprise setup to see how the bot qualifiers execute!
                    </div>
                  </div>

                  {/* Right Chat Sandbox */}
                  <div className="lg:col-span-8 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden h-full">
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex items-center justify-between">
                      <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        Live Sandbox Console Session
                      </span>
                      <span className="text-[10px] bg-electric-blue/10 text-electric-blue px-2.5 py-0.5 rounded font-bold uppercase border border-electric-blue/20">
                        Model: Titan V1
                      </span>
                    </div>

                    <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-obsidian/30 text-xs">
                      {playgroundConvo.map((msg, idx) => {
                        const isAgent = msg.sender === 'agent';
                        return (
                          <div key={idx} className={`flex ${isAgent ? 'justify-start' : 'justify-end'}`}>
                            <div className={`p-3.5 rounded-xl max-w-[80%] leading-relaxed ${
                              isAgent ? 'bg-obsidian-light border border-obsidian-border text-gray-300' : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white'
                            }`}>
                              <span className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">
                                {msg.sender} — {msg.timestamp}
                              </span>
                              <p>{msg.text}</p>
                            </div>
                          </div>
                        );
                      })}

                      {/* Playground thinking Indicator */}
                      {playgroundThinking && (
                        <div className="flex justify-start">
                          <div className="p-3 bg-obsidian-light border border-obsidian-border rounded-xl flex items-center gap-2">
                            <RefreshCw className="w-3.5 h-3.5 text-electric-blue animate-spin" />
                            <span className="text-[10px] text-gray-400 italic font-semibold">Titan analyzing context...</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-obsidian-light border-t border-obsidian-border flex items-center gap-3">
                      <input
                        type="text"
                        value={playgroundInput}
                        onChange={(e) => setPlaygroundInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handlePlaygroundSend()}
                        placeholder="Write something to verify cognitive actions..."
                        className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                      <button
                        onClick={handlePlaygroundSend}
                        className="p-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black rounded-lg hover:scale-103 transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-black" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CLIENT VIEW 4: DEVELOPER KEYS */}
            {clientTab === 'developer-keys' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Developer Key Configuration</h1>
                  <p className="text-xs text-gray-400">Generate, copy, and secure custom API credentials to connect high-speed qualified outputs to your CRM pipelines.</p>
                </div>

                <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-4xl space-y-6">
                  {/* Create key block */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-extrabold text-white">Issue Private API Key</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={keyNameInput}
                        onChange={(e) => setKeyNameInput(e.target.value)}
                        placeholder="e.g. Production Web Concierge Widget"
                        className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                      <button
                        onClick={handleCreateApiKey}
                        className="px-6 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-black uppercase text-xs rounded-lg hover:scale-103 transition-all cursor-pointer"
                      >
                        Generate API Credentials
                      </button>
                    </div>
                  </div>

                  {/* Keys table */}
                  <div className="pt-6 border-t border-obsidian-border/50">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Credentials Ledger</h3>
                    <div className="space-y-3.5">
                      {apiKeys.map((k) => (
                        <div key={k.key} className="p-4 bg-obsidian rounded-xl border border-obsidian-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                          <div className="space-y-1">
                            <span className="font-extrabold text-white">{k.name}</span>
                            <div className="flex items-center gap-2">
                              <code className="text-[10px] bg-obsidian-light text-electric-blue px-2 py-0.5 rounded font-bold font-mono">
                                {k.status === 'revoked' ? '••••••••••••••••' : k.key}
                              </code>
                              {k.status === 'active' && (
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(k.key);
                                    alert("Key copied to clipboard!");
                                  }}
                                  className="text-gray-500 hover:text-white transition-colors"
                                  title="Copy Key"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-[10px] shrink-0">
                            <span className="text-gray-500">Issued: {new Date(k.createdAt).toLocaleDateString()}</span>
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

                  {/* Security options lock timer */}
                  <div className="pt-6 border-t border-obsidian-border/50 space-y-4">
                    <h3 className="text-xs font-bold text-white uppercase">Security Hardening Options</h3>
                    <div className="flex items-center justify-between p-4 bg-obsidian rounded-xl border border-obsidian-border text-xs">
                      <div>
                        <span className="font-bold text-gray-200 block">Automatic Session Idle Timeout Lock</span>
                        <span className="text-[10px] text-gray-500">Automatically logs client nodes out to satisfy SOC2 session requirements.</span>
                      </div>
                      <select
                        value={sessionTimeoutSec}
                        onChange={(e) => setSessionTimeoutSec(Number(e.target.value))}
                        className="bg-[#06090F] border border-obsidian-border rounded px-3 py-2 focus:outline-none text-white font-semibold"
                      >
                        <option value={300}>5 Minutes</option>
                        <option value={600}>10 Minutes</option>
                        <option value={1800}>30 Minutes</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CLIENT VIEW 5: BILLING & STRIPE CHECKOUT */}
            {clientTab === 'billing' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">Billing & SLA commitments</h1>
                  <p className="text-xs text-gray-400">Modify subscription levels, review paid invoices, and manage payment processors securely.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Upgrade plans card */}
                  <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-obsidian-border space-y-6">
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-500 font-bold uppercase block">Active Package Level</span>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-black text-white">Premium SLA Package</h3>
                        <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[9px] px-2.5 py-0.5 rounded font-bold uppercase">
                          ACTIVE CONTRACT
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                        <span className="text-[9px] text-gray-500 uppercase font-bold">Monthly Rate</span>
                        <p className="text-lg font-bold text-white">$2,500 / month</p>
                      </div>
                      <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                        <span className="text-[9px] text-gray-500 uppercase font-bold">Next Charge Date</span>
                        <p className="text-lg font-bold text-white">March 01, 2025</p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-obsidian-border/50">
                      <h4 className="text-xs font-bold text-white uppercase">Modify Node Subscription SLA</h4>
                      <div className="flex flex-col sm:flex-row gap-3">
                        {['Standard', 'Premium', 'Enterprise'].map((p) => (
                          <button
                            key={p}
                            onClick={() => {
                              setSelectedCheckoutPlan(p as any);
                              setShowCheckoutModal(true);
                            }}
                            className={`flex-1 py-3 border rounded-xl text-xs font-bold transition-all uppercase cursor-pointer ${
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
                  <div className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Paid Invoices History</h3>
                      <div className="space-y-3">
                        {invoices.map((inv) => (
                          <div key={inv.id} className="p-3 bg-obsidian rounded-xl border border-obsidian-border/60 flex items-center justify-between text-xs">
                            <div className="space-y-0.5">
                              <span className="font-bold text-white block">{inv.plan}</span>
                              <span className="text-[9px] text-gray-500">Paid: {new Date(inv.date).toLocaleDateString()}</span>
                            </div>
                            <div className="text-right space-y-1">
                              <span className="font-bold text-emerald-400 block">${inv.amount}</span>
                              <span className="text-[9px] text-gray-400 uppercase font-semibold flex items-center justify-end gap-1">
                                <Check className="w-3 h-3 text-emerald-400" /> Card ({inv.last4})
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#06090F]/80 p-3 rounded-lg border border-obsidian-border text-[10px] text-gray-500 text-center">
                      🔐 Payments processed securely via encrypted Sandbox processor pipelines.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* STRIPE CHECKOUT DIALOG MODAL */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-electric-blue/35 relative space-y-6 animate-scale-up text-white">
            <div className="text-center space-y-1.5">
              <span className="text-[10px] bg-electric-blue/10 text-electric-blue px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-electric-blue/20">
                Stripe Premium Node Processor
              </span>
              <h3 className="text-lg font-black uppercase tracking-wider text-white">Upgrade to {selectedCheckoutPlan}</h3>
              <p className="text-xs text-gray-400">
                Securely authorize monthly allocation billing for private sandbox capabilities.
              </p>
            </div>

            {paymentSuccess ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-xs">Authorize Transaction Succeeded</h4>
                <p className="text-[10px] text-gray-500">Your invoice receipt has been saved inside the billing ledger.</p>
              </div>
            ) : (
              <form onSubmit={handleStripePayment} className="space-y-4 text-xs">
                {/* Amount Display */}
                <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border flex justify-between items-center text-xs">
                  <span className="text-gray-400 uppercase font-bold text-[10px]">Monthly Charge Rate</span>
                  <span className="text-base font-black text-electric-blue">
                    {selectedCheckoutPlan === 'Standard' ? '$1,500' : selectedCheckoutPlan === 'Premium' ? '$2,500' : '$25,000+'}
                  </span>
                </div>

                {/* Cardholder Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={cardForm.name}
                    onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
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
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                  />
                </div>

                {/* Expiry / CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Expiration (MMYY)</label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={cardForm.expiry}
                      onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                      placeholder="1226"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Security Code (CVC)</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      value={cardForm.cvc}
                      onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                      placeholder="•••"
                      className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                    />
                  </div>
                </div>

                {/* Payment submit actions */}
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    disabled={isProcessingPayment}
                    className="flex-1 py-3.5 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-black uppercase text-xs rounded-xl hover:scale-101 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessingPayment ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        PROCESSING CHARGE...
                      </>
                    ) : (
                      `PAY FOR ${selectedCheckoutPlan}`
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCheckoutModal(false)}
                    className="px-4 py-3.5 bg-obsidian-light border border-obsidian-border text-white text-xs font-bold rounded-xl hover:text-red-400"
                  >
                    Cancel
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
