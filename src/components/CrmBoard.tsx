import React, { useState } from 'react';
import { Lead, useAppState } from '../lib/state';
import { Filter, Users, ArrowRight, CheckCircle2, TrendingUp, Search, PlusCircle, Trash2 } from 'lucide-react';

export const CrmBoard: React.FC = () => {
  const { leads, updateLeadStatus, addLead } = useAppState();

  const [searchQuery, setSearchQuery] = useState('');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'United States',
    budget: '$1,500/month',
    businessGoal: '',
  });

  const columns: Lead['status'][] = ['new', 'contacted', 'qualified', 'converted', 'lost'];

  // Handle Drag & Drop
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Lead['status']) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData('text/plain');
    if (leadId) {
      updateLeadStatus(leadId, targetStatus);
    }
  };

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.name || !newLeadForm.company || !newLeadForm.email) {
      alert('Please fill out Name, Company, and Email to stage this lead.');
      return;
    }
    addLead(newLeadForm);
    setNewLeadForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      country: 'United States',
      budget: '$1,500/month',
      businessGoal: '',
    });
    setShowAddModal(false);
  };

  // Filtered Leads
  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.businessGoal.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBudget =
      budgetFilter === 'all' ||
      lead.budget.toLowerCase().includes(budgetFilter.toLowerCase());

    return matchesSearch && matchesBudget;
  });

  return (
    <div className="space-y-6">

      {/* Control Actions Panel */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-[#080C14] border border-obsidian-border p-4 rounded-xl">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search leads, goal framework..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-[#06090F] border border-obsidian-border rounded-lg text-xs focus:outline-none focus:border-electric-blue text-white w-64"
            />
          </div>

          {/* Budget filter */}
          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            className="px-3 py-2.5 bg-[#06090F] border border-obsidian-border rounded-lg text-xs focus:outline-none focus:border-electric-blue text-white"
          >
            <option value="all">All Budget Tiers</option>
            <option value="$1,500">Standard ($1,500/mo)</option>
            <option value="$2,500">Premium ($2,500/mo)</option>
            <option value="$25,000">Enterprise ($25,000+)</option>
          </select>
        </div>

        {/* Add Lead trigger */}
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-electric-blue to-blue-600 text-black text-xs font-black uppercase tracking-wider rounded-lg hover:scale-103 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> Inject New Lead
        </button>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colLeads = filteredLeads.filter(l => l.status === col);
          return (
            <div
              key={col}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col)}
              className="bg-[#080C14]/65 border border-obsidian-border/80 rounded-xl p-4 flex flex-col min-h-[480px]"
            >
              {/* Column Title */}
              <div className="flex items-center justify-between mb-4 border-b border-obsidian-border/50 pb-2">
                <span className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${
                    col === 'new' ? 'bg-blue-400' :
                    col === 'contacted' ? 'bg-amber-400' :
                    col === 'qualified' ? 'bg-purple-400' :
                    col === 'converted' ? 'bg-emerald-400 animate-pulse' :
                    'bg-gray-400'
                  }`} />
                  {col}
                </span>
                <span className="text-[10px] bg-obsidian-light/65 px-2 py-0.5 rounded-full text-gray-400 font-bold">
                  {colLeads.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[450px] pr-1">
                {colLeads.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-obsidian-border/30 rounded-lg text-gray-500 text-[10px] italic">
                    Drop lead nodes here
                  </div>
                ) : (
                  colLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lead.id)}
                      className="bg-obsidian border border-obsidian-border/60 p-3.5 rounded-lg hover:border-electric-blue/45 transition-all cursor-grab active:cursor-grabbing space-y-3 group relative hover:shadow-[0_4px_12px_rgba(0,240,255,0.05)]"
                    >
                      <div className="flex flex-col">
                        <span className="font-extrabold text-xs text-white group-hover:text-electric-blue transition-colors">
                          {lead.name}
                        </span>
                        <span className="text-[10px] text-gray-500">{lead.company}</span>
                      </div>

                      <div className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed bg-[#080C14] p-1.5 rounded border border-obsidian-border/40">
                        {lead.businessGoal || 'No objective outlined.'}
                      </div>

                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-electric-blue font-bold">{lead.budget}</span>
                        <span className="text-[9px] text-gray-500 font-semibold">{lead.country}</span>
                      </div>

                      {/* Quick Shift actions for non-desktop browsers or accessible clicks */}
                      <div className="flex justify-end gap-1.5 pt-2 border-t border-obsidian-border/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                          className="bg-[#06090F] border border-obsidian-border rounded text-[9px] text-gray-400 px-1 py-0.5 focus:outline-none"
                        >
                          {columns.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg p-6 rounded-2xl border border-electric-blue/30 space-y-6 relative animate-scale-up">
            <div className="flex items-center justify-between border-b border-obsidian-border pb-3">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Inject Target Lead Node</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white text-xs uppercase font-extrabold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAddLead} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Name</label>
                  <input
                    type="text"
                    required
                    value={newLeadForm.name}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Company</label>
                  <input
                    type="text"
                    required
                    value={newLeadForm.company}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                    placeholder="Infinity Corp"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Email</label>
                  <input
                    type="email"
                    required
                    value={newLeadForm.email}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                    placeholder="jane@infinity.co"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Phone</label>
                  <input
                    type="text"
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                    placeholder="+1 (555) 012-3456"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Country</label>
                  <input
                    type="text"
                    value={newLeadForm.country}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, country: e.target.value })}
                    placeholder="United States"
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase">Target Budget</label>
                  <select
                    value={newLeadForm.budget}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, budget: e.target.value })}
                    className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white"
                  >
                    <option value="$1,500/month">Standard ($1,500/mo)</option>
                    <option value="$2,500/month">Premium ($2,500/mo)</option>
                    <option value="$25,000+">Enterprise ($25,000+)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-bold uppercase block">Core Goal</label>
                <textarea
                  value={newLeadForm.businessGoal}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, businessGoal: e.target.value })}
                  placeholder="Automate high-intent customer routing via SMS nodes..."
                  rows={2}
                  className="w-full bg-[#06090F] border border-obsidian-border rounded-lg px-3 py-2 text-white resize-none"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-black uppercase text-xs rounded-xl hover:scale-101 transition-all"
                >
                  Stage & Capture Lead
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-3 bg-obsidian-light border border-obsidian-border text-white text-xs rounded-xl hover:bg-obsidian hover:text-red-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
