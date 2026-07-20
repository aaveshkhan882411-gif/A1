import React, { useState } from 'react';
import { useAppState } from '../lib/state';
import { CheckCircle2, AlertTriangle, Send, ShieldAlert } from 'lucide-react';

interface LeadFormProps {
  initialBudget?: string;
  onSuccessCallback?: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ initialBudget = '', onSuccessCallback }) => {
  const { addLead } = useAppState();

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'United States',
    budget: initialBudget || '$2,500/month',
    businessGoal: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Robust Form Validation
  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required.";
    if (!form.company.trim()) tempErrors.company = "Corporate / Business name is required.";

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      tempErrors.email = "Business email is required.";
    } else if (!emailRegex.test(form.email)) {
      tempErrors.email = "Please specify a valid corporate email format.";
    }

    // Phone qualification format
    if (!form.phone.trim()) {
      tempErrors.phone = "Phone number is required for AI SMS validation.";
    }

    if (!form.businessGoal.trim()) {
      tempErrors.businessGoal = "Please briefly outline your key sales / conversion goal.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate premium backend validation delay & spam prevention triggers
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Save lead inside unified App State
    addLead({
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      country: form.country,
      budget: form.budget,
      businessGoal: form.businessGoal
    });

    setIsSubmitting(false);
    setSuccess(true);

    if (onSuccessCallback) {
      setTimeout(() => {
        onSuccessCallback();
      }, 2500);
    }
  };

  return (
    <div className="glass-panel p-8 rounded-2xl border border-electric-blue/30 relative">

      {/* Spam protection / Anti-bot tag indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-1 text-[10px] text-gray-500">
        <ShieldAlert className="w-3.5 h-3.5 text-electric-blue" />
        SECURE HTTPS VERIFICATION
      </div>

      {success ? (
        <div className="text-center py-12 space-y-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Lead Qualified Successfully!</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
              Your parameters have been logged. The GrowthAI agent suite is staging an automated orchestration thread. Check your inbox and registered mobile phone shortly.
            </p>
          </div>
          <div className="inline-flex text-[10px] uppercase font-bold text-electric-blue tracking-widest bg-electric-blue/10 px-3 py-1.5 rounded border border-electric-blue/20">
            SECURE HANDOFF READY
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="space-y-1">
            <h3 className="text-lg font-black text-white">Staging Target Workforce Parameters</h3>
            <p className="text-xs text-gray-400">Provide deployment parameters for direct qualification.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Marcus Aurelius"
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              />
              {errors.name && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" /> {errors.name}</p>}
            </div>

            {/* Corporate Name */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Company / Business</label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="GrowthAI Corporate"
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              />
              {errors.company && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" /> {errors.company}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Business Email */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Corporate Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="marcus@growthaiagents.com"
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              />
              {errors.email && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" /> {errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Phone (SMS Validation)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 019-2834"
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              />
              {errors.phone && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" /> {errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Country */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Country</label>
              <select
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              >
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Japan">Japan</option>
                <option value="Australia">Australia</option>
              </select>
            </div>

            {/* Budget range selector */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Target Budget Range</label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
              >
                <option value="$1,500/month">Standard Plan ($1,500/mo)</option>
                <option value="$2,500/month">Premium Plan ($2,500/mo)</option>
                <option value="$25,000+">Enterprise Custom ($25,000+)</option>
              </select>
            </div>
          </div>

          {/* Business Goal */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Business Conversion Goal</label>
            <input
              type="text"
              value={form.businessGoal}
              onChange={(e) => setForm({ ...form, businessGoal: e.target.value })}
              placeholder="Deploy 24/7 Web Receptionist to qualification sync on HubSpot CRM"
              className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors"
            />
            {errors.businessGoal && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertTriangle className="w-3 h-3" /> {errors.businessGoal}</p>}
          </div>

          {/* Additional notes message */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Optional Secure Direct Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Any details on custom multi-region or private model requirements..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs text-white focus:outline-none focus:border-electric-blue transition-colors resize-none"
            />
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-electric-blue via-blue-600 to-indigo-700 text-black text-xs font-black uppercase tracking-wider rounded-xl hover:scale-101 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] disabled:opacity-40 disabled:hover:scale-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                DETERMINING PIPELINE COMPLIANCE...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                STRIKE REVENUE WORKFORCE NOW
              </>
            )}
          </button>

        </form>
      )}

    </div>
  );
};
