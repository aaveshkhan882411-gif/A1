import React, { useState } from 'react';
import { useAppState, Lead, Appointment, Conversation } from '../lib/state';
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
  UserCheck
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

  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'conversations' | 'appointments' | 'settings' | 'billing'>('overview');
  const [selectedConvoId, setSelectedConvoId] = useState<string | null>(conversations[0]?.id || null);
  const [replyText, setReplyText] = useState('');

  // Selected convo helper
  const activeConvo = conversations.find(c => c.id === selectedConvoId);

  // Billing states
  const [billingPlan, setBillingPlan] = useState<'Standard' | 'Premium' | 'Enterprise'>('Premium');

  const handleSendAdminReply = () => {
    if (!replyText.trim() || !selectedConvoId) return;
    addConversationMessage(selectedConvoId, 'human', replyText);
    setReplyText('');
  };

  // Safe dashboard guard
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass-panel p-8 rounded-2xl max-w-md text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold">Access Unauthorized</h2>
          <p className="text-xs text-gray-400">Please establish a secure session or log in with verified administrator credentials to view this data node.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#06090F] flex flex-col lg:flex-row border-t border-obsidian-border">

      {/* Dashboard Left Sidebar */}
      <aside className="w-full lg:w-64 bg-[#080C14] border-b lg:border-b-0 lg:border-r border-obsidian-border p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">

          {/* User Bio Capsule */}
          <div className="flex items-center gap-3 bg-obsidian-light p-3.5 rounded-xl border border-obsidian-border">
            <div className="w-10 h-10 rounded-lg bg-electric-blue/10 border border-electric-blue/40 flex items-center justify-center font-black text-electric-blue">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-white truncate">{currentUser.name}</span>
              <span className="text-[10px] text-gray-400 truncate">{currentUser.company || 'Enterprise Partner'}</span>
              <span className="text-[9px] uppercase font-semibold text-electric-blue tracking-wider mt-0.5">{currentUser.role}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 px-3">Management Nodes</p>

            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'overview' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <Cpu className="w-4 h-4" /> Client Overview
            </button>

            <button
              onClick={() => setActiveTab('leads')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'leads' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <span className="flex items-center gap-3">
                <Users className="w-4 h-4" /> Qualified Leads
              </span>
              <span className="bg-electric-blue/20 text-electric-blue text-[9px] px-2 py-0.5 rounded-full font-bold">{leads.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('conversations')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'conversations' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <span className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4" /> Live Chats
              </span>
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[9px] px-2 py-0.5 rounded-full font-bold">
                {conversations.filter(c => c.status === 'handoff').length} FLAG
              </span>
            </button>

            <button
              onClick={() => setActiveTab('appointments')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'appointments' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <span className="flex items-center gap-3">
                <Calendar className="w-4 h-4" /> Scheduled Events
              </span>
              <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full font-bold">
                {appointments.filter(a => a.status === 'scheduled').length}
              </span>
            </button>

            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mt-6 mb-2 px-3">Administration</p>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'settings' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <Sliders className="w-4 h-4" /> Agent Architect Settings
            </button>

            <button
              onClick={() => setActiveTab('billing')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'billing' ? 'bg-electric-blue/10 border-l-2 border-electric-blue text-electric-blue' : 'text-gray-400 hover:text-white hover:bg-obsidian-light'
              }`}
            >
              <CreditCard className="w-4 h-4" /> Subscription & Node SLA
            </button>

          </nav>

        </div>

        {/* Action Bottom */}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-xs font-bold text-red-400 hover:bg-red-500/10 p-2.5 rounded-lg transition-colors mt-8 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Terminate Session
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 space-y-8 overflow-x-hidden">

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">

            {/* Header / Intro */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  <Database className="w-6 h-6 text-electric-blue" />
                  Cognitive Command Node
                </h1>
                <p className="text-xs text-gray-400">Review instant acquisition metrics, real-time qualified leads, and active agent threads.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block">Core Gateway Uptime</span>
                  <span className="text-xs text-emerald-400 font-bold">99.997% — STABLE ACTIVE</span>
                </div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Total Active Leads</span>
                  <p className="text-2xl font-black text-white">{leads.length}</p>
                  <span className="text-[9px] text-emerald-400 font-bold block">+18% Monthly Boost</span>
                </div>
                <div className="p-3 bg-electric-blue/10 rounded-lg border border-electric-blue/20 text-electric-blue">
                  <Users className="w-5 h-5" />
                </div>
              </div>

              <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Total Conversations</span>
                  <p className="text-2xl font-black text-white">{conversations.length}</p>
                  <span className="text-[9px] text-emerald-400 font-bold block">100% SLA Response</span>
                </div>
                <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
              </div>

              <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Auto Bookings</span>
                  <p className="text-2xl font-black text-white">
                    {appointments.filter(a => a.status === 'scheduled').length}
                  </p>
                  <span className="text-[9px] text-emerald-400 font-bold block">No Human Overheads</span>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-400">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              <div className="glass-panel p-5 rounded-xl border border-obsidian-border flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Calculated Return</span>
                  <p className="text-2xl font-black text-white">$148,200</p>
                  <span className="text-[9px] text-electric-blue font-bold block">12.5x Standard ROI</span>
                </div>
                <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-amber-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

            </div>

            {/* Main Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

              {/* Left Column: Visual Revenue Chart Area */}
              <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-obsidian-border space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-white">Capture Velocity & Revenue Trend</h3>
                    <p className="text-[11px] text-gray-500">Autonomous revenue acceleration over previous operational timelines.</p>
                  </div>
                  <span className="text-xs bg-electric-blue/10 text-electric-blue px-2.5 py-1 rounded-full border border-electric-blue/20 font-bold">
                    Active Module: Titan V1
                  </span>
                </div>

                {/* Simulated Chart via styled CSS bars to avoid layout breaking library imports */}
                <div className="h-48 flex items-end justify-between gap-3 pt-6 px-4 bg-obsidian-light rounded-xl border border-obsidian-border/50">
                  {[
                    { label: 'Jan', current: 20, growth: 45 },
                    { label: 'Feb', current: 24, growth: 58 },
                    { label: 'Mar', current: 28, growth: 72 },
                    { label: 'Apr', current: 35, growth: 95 },
                    { label: 'May', current: 40, growth: 120 },
                    { label: 'Jun', current: 42, growth: 148 }
                  ].map((item, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center justify-end h-full gap-2 group relative">

                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full mb-2 bg-[#06090F] border border-electric-blue/40 p-2 rounded text-[10px] hidden group-hover:block z-10 text-center">
                        <p className="text-gray-400 uppercase font-bold text-[8px]">GrowthAI Output</p>
                        <p className="font-extrabold text-electric-blue">${item.growth}K</p>
                      </div>

                      <div className="w-full flex gap-1 items-end justify-center h-full">
                        {/* Current/Old business bar */}
                        <div
                          className="w-2 sm:w-3.5 bg-gray-600/40 rounded-t"
                          style={{ height: `${(item.current / 150) * 100}%` }}
                        />
                        {/* GrowthAI optimized bar */}
                        <div
                          className="w-2.5 sm:w-4 bg-gradient-to-t from-blue-600 to-electric-blue rounded-t shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                          style={{ height: `${(item.growth / 150) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-500 font-semibold">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-6 text-[10px] text-gray-400 font-semibold pt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-gray-600/40" />
                    <span>Unoptimized Historical Pipeline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-electric-blue" />
                    <span>GrowthAI Cognitive Automated Pipeline</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Live Notifications Hub */}
              <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <Bell className="w-4 h-4 text-electric-blue" />
                      Incident Node Center
                    </h3>
                    {notifications.length > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-[9px] text-red-400 hover:underline uppercase font-bold"
                      >
                        Purge All
                      </button>
                    )}
                  </div>

                  <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="text-center py-10 text-gray-500 text-xs">
                        No outstanding issues. Security systems nominal.
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                            notif.read
                              ? 'bg-obsidian-light/35 border-obsidian-border text-gray-400'
                              : 'bg-electric-blue/5 border-electric-blue/20 text-gray-200 hover:border-electric-blue/40'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-extrabold uppercase text-[9px] tracking-wider text-electric-blue">
                              {notif.type} Event
                            </span>
                            <span className="text-[8px] text-gray-500">
                              {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="font-bold text-xs text-white">{notif.title}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{notif.description}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="bg-[#06090F]/80 p-3 rounded-lg border border-obsidian-border/50 text-[10px] text-gray-500 leading-relaxed text-center">
                  🔐 SOC2 compliance monitor tracking: All API endpoints, webhooks and CRM pipelines are currently active and compliant.
                </div>

              </div>

            </div>

            {/* Bottom Real-time activity log feed */}
            <div className="glass-panel p-6 rounded-2xl border border-obsidian-border space-y-4">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-electric-blue" />
                Audit Logs & Automated Dispatches
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto text-[11px]">
                {activityLogs.map((log) => (
                  <div key={log.id} className="flex items-start justify-between p-2.5 bg-obsidian-light/30 border-b border-obsidian-border/50">
                    <div className="space-y-1">
                      <p className="font-bold text-gray-200">
                        {log.action} — <span className="text-electric-blue text-[10px]">{log.performedBy}</span>
                      </p>
                      {log.details && <p className="text-gray-400 text-[10px] leading-tight">{log.details}</p>}
                    </div>
                    <span className="text-[9px] text-gray-500 shrink-0 ml-4 font-semibold">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: LEADS TABLE */}
        {activeTab === 'leads' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Active Conversion Pipeline</h1>
              <p className="text-xs text-gray-400">Instantly inspect customer budget ranges, goal frameworks, and automatically tag conversion milestones.</p>
            </div>

            <div className="glass-panel rounded-2xl border border-obsidian-border overflow-hidden">
              <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex justify-between items-center">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Leads Ledger</span>
                <span className="text-[10px] text-gray-400">{leads.length} Total Registered Database Logs</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#080C14] border-b border-obsidian-border uppercase text-[9px] tracking-widest text-gray-400 font-bold">
                    <tr>
                      <th className="p-4">Prospect</th>
                      <th className="p-4">Corporate Entity</th>
                      <th className="p-4">Budget Range</th>
                      <th className="p-4">Target Conversion Goal</th>
                      <th className="p-4">Lead Status</th>
                      <th className="p-4 text-right">Pipeline Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-obsidian-border/40">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-obsidian-light/20 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-white">{lead.name}</p>
                          <p className="text-[10px] text-gray-500">{lead.email}</p>
                          <p className="text-[10px] text-gray-500">{lead.phone}</p>
                        </td>
                        <td className="p-4 font-bold text-gray-300">
                          {lead.company}
                        </td>
                        <td className="p-4 font-bold text-electric-blue">
                          {lead.budget}
                        </td>
                        <td className="p-4 text-gray-400 max-w-xs truncate" title={lead.businessGoal}>
                          {lead.businessGoal}
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                            lead.status === 'new' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                            lead.status === 'contacted' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            lead.status === 'qualified' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                            lead.status === 'converted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                            className="bg-[#06090F] border border-obsidian-border rounded px-2 py-1 text-[11px] text-gray-300 focus:outline-none focus:border-electric-blue"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="qualified">Qualified</option>
                            <option value="converted">Converted</option>
                            <option value="lost">Lost</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: CONVERSATIONS */}
        {activeTab === 'conversations' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Active Live Agent Auditing</h1>
              <p className="text-xs text-gray-400">Monitor continuous AI communications or instantly override and execute manual handoff replies.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[600px]">

              {/* Left Column: Conversational Threads List */}
              <div className="lg:col-span-4 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden">
                <div className="p-4 bg-obsidian-light border-b border-obsidian-border font-bold text-xs uppercase tracking-wider text-gray-400">
                  Customer Sessions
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

              {/* Right Column: Interaction Window */}
              <div className="lg:col-span-8 glass-panel rounded-2xl border border-obsidian-border flex flex-col overflow-hidden h-full">
                {activeConvo ? (
                  <>
                    {/* Active Convo Header */}
                    <div className="p-4 bg-obsidian-light border-b border-obsidian-border flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-white">{activeConvo.clientName}</h3>
                        <p className="text-[10px] text-gray-500">{activeConvo.topic}</p>
                      </div>
                      <span className="text-xs text-electric-blue font-semibold uppercase bg-electric-blue/10 px-2.5 py-1 rounded">
                        Status: {activeConvo.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-obsidian/30">
                      {activeConvo.messages.map((m) => (
                        <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`p-3 rounded-xl max-w-[75%] text-xs leading-relaxed ${
                            m.sender === 'user'
                              ? 'bg-obsidian-light border border-obsidian-border text-gray-300'
                              : m.sender === 'agent'
                              ? 'bg-electric-blue/10 border border-electric-blue/20 text-white'
                              : 'bg-[#15233F] border border-electric-blue/30 text-white'
                          }`}>
                            <div className="flex justify-between items-center gap-6 mb-1 text-[9px] text-gray-500 uppercase font-black tracking-widest">
                              <span>{m.sender}</span>
                              <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <p>{m.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Text Reply Action */}
                    <div className="p-4 bg-obsidian-light border-t border-obsidian-border flex items-center gap-3">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendAdminReply()}
                        placeholder="Type manual override statement to dispatch into agent timeline..."
                        className="flex-1 bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                      />
                      <button
                        onClick={handleSendAdminReply}
                        className="px-4 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-bold rounded-lg hover:scale-103 transition-all"
                      >
                        <Send className="w-4 h-4 text-black" />
                      </button>
                    </div>

                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <MessageSquare className="w-10 h-10 text-gray-600 animate-bounce" />
                    <h3 className="text-sm font-bold text-white">No Session Thread Selected</h3>
                    <p className="text-xs text-gray-500 max-w-xs">Select any customer transaction log from the side grid panel to inspect message history.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">AI Scheduled Briefings</h1>
              <p className="text-xs text-gray-400">Autonomous calendar synchronization ledger. Cancel or modify consultation events below.</p>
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
                      <span className="text-[10px] text-gray-500 font-bold">Node Appt #{appt.id}</span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">{appt.leadName}</h4>
                      <p className="text-[11px] text-gray-400">{appt.email}</p>
                    </div>

                    <div className="pt-2 border-t border-obsidian-border/50 text-xs text-gray-300 grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[9px] text-gray-500 font-bold block uppercase">Date</span>
                        <span className="font-semibold text-white">{appt.date}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-500 font-bold block uppercase">Time (UTC)</span>
                        <span className="font-semibold text-white">{appt.time}</span>
                      </div>
                    </div>

                    {appt.notes && (
                      <p className="text-[10px] text-gray-400 italic bg-obsidian/40 p-2.5 rounded border border-obsidian-border">
                        Notes: "{appt.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-obsidian-border/50">
                    <button
                      onClick={() => updateAppointmentStatus(appt.id, 'completed')}
                      className="flex-1 py-2 rounded bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-bold text-emerald-400 uppercase tracking-wider hover:bg-emerald-500 hover:text-black transition-all"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => updateAppointmentStatus(appt.id, 'canceled')}
                      className="py-2 px-3 rounded bg-red-500/10 border border-red-500/25 text-[10px] font-bold text-red-400 uppercase hover:bg-red-500 hover:text-white transition-all"
                    >
                      Cancel
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 5: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">AI Agent Configuration</h1>
              <p className="text-xs text-gray-400">Reconfigure runtime parameters, cognitive tone, integrations, and webhooks.</p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-obsidian-border max-w-3xl space-y-6">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {/* Setting 1: Bot Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Cognitive Agent Name</label>
                  <input
                    type="text"
                    value={settings.aiName}
                    onChange={(e) => updateSettings({ aiName: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                  />
                </div>

                {/* Setting 2: Cognitive Tone */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Interaction Tone</label>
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
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Integration Triggers</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* WhatsApp */}
                  <label className="flex items-center justify-between p-4 bg-[#06090F]/60 rounded-xl border border-obsidian-border cursor-pointer hover:border-electric-blue/30 transition-colors">
                    <span className="text-xs font-bold text-gray-300">WhatsApp Automation Core</span>
                    <input
                      type="checkbox"
                      checked={settings.whatsappIntegration}
                      onChange={(e) => updateSettings({ whatsappIntegration: e.target.checked })}
                      className="w-4 h-4 rounded text-electric-blue bg-obsidian-border border-obsidian-border focus:ring-0 focus:outline-none"
                    />
                  </label>

                  {/* CRM */}
                  <label className="flex items-center justify-between p-4 bg-[#06090F]/60 rounded-xl border border-obsidian-border cursor-pointer hover:border-electric-blue/30 transition-colors">
                    <span className="text-xs font-bold text-gray-300">Bidirectional CRM Sync</span>
                    <input
                      type="checkbox"
                      checked={settings.crmIntegration}
                      onChange={(e) => updateSettings({ crmIntegration: e.target.checked })}
                      className="w-4 h-4 rounded text-electric-blue bg-obsidian-border border-obsidian-border focus:ring-0 focus:outline-none"
                    />
                  </label>

                </div>
              </div>

              {/* Webhook */}
              <div className="space-y-1 pt-4">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Direct Webhook Integration URL</label>
                <input
                  type="text"
                  value={settings.webhookUrl}
                  onChange={(e) => updateSettings({ webhookUrl: e.target.value })}
                  placeholder="https://api.yourdomain.com/growthai/callback"
                  className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-electric-blue text-white"
                />
                <span className="text-[9px] text-gray-500 block">All lead captures, state milestones, and conversation sessions will dispatch standard JSON to this node.</span>
              </div>

              {/* Confirm Alert */}
              <div className="bg-emerald-500/10 border border-emerald-500/25 text-[10px] text-emerald-400 p-4 rounded-xl flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Parameters dynamically saved inside secure local session buffer. Database triggers validated.
              </div>

            </div>

          </div>
        )}

        {/* TAB 6: BILLING */}
        {activeTab === 'billing' && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Billing & Node Resource SLA</h1>
              <p className="text-xs text-gray-400">Review outstanding commitments, private processor instances, and active monthly contracts.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

              {/* Left Column: Sub details */}
              <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-obsidian-border space-y-6">

                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Active Package Status</span>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-black text-white">{billingPlan} Plan</h3>
                    <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[9px] px-2.5 py-0.5 rounded font-bold uppercase">
                      Active Contract
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                    <span className="text-[9px] text-gray-500 uppercase font-bold">Monthly Price</span>
                    <p className="text-lg font-bold text-white">
                      {billingPlan === 'Standard' ? '$1,500' : billingPlan === 'Premium' ? '$2,500' : '$25,000+'}
                    </p>
                  </div>
                  <div className="p-4 bg-obsidian-light rounded-xl border border-obsidian-border">
                    <span className="text-[9px] text-gray-500 uppercase font-bold">Billing Cycle</span>
                    <p className="text-lg font-bold text-white">Monthly</p>
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-obsidian-border/50">
                  <h4 className="text-xs font-bold text-white uppercase">Change Node Subscription</h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {['Standard', 'Premium', 'Enterprise'].map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          setBillingPlan(p as any);
                          alert(`Subscription upgraded to ${p}! Core node parameters updated.`);
                        }}
                        className={`flex-1 py-3 border rounded-xl text-xs font-bold transition-all uppercase ${
                          billingPlan === p
                            ? 'bg-electric-blue/10 border-electric-blue text-electric-blue'
                            : 'bg-[#06090F] border-obsidian-border text-gray-400 hover:text-white'
                        }`}
                      >
                        Select {p}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Node hardware SLA info */}
              <div className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-obsidian-border flex flex-col justify-between space-y-6">

                <div className="space-y-3">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Processing Resources</span>
                  <h3 className="text-sm font-extrabold text-white">Dedicated GPU Clusters</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Premium and Enterprise subscriptions deploy private cluster partitions. Query throughput is optimized for lightning speeds and complete SOC2 data security.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-gray-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>99.99% Guaranteed SLA</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Private SQL Sandbox Schema</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Private API Webhook Router</span>
                  </li>
                </ul>

                <div className="bg-[#06090F]/80 p-3 rounded-lg border border-obsidian-border text-[10px] text-gray-500 text-center">
                  To cancel this contract, please write to your dedicated GrowthAI account manager directly.
                </div>

              </div>

            </div>

          </div>
        )}

      </main>

    </div>
  );
};
