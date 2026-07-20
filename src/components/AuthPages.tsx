import React, { useState } from 'react';
import { useAppState } from '../lib/state';
import { ShieldCheck, UserCheck, AlertTriangle } from 'lucide-react';

interface AuthPagesProps {
  onNavigate: (path: string) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({ onNavigate }) => {
  const { login, signup } = useAppState();

  const [activeMode, setActiveMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      if (activeMode === 'login') {
        if (!form.email.trim()) {
          setErrorMsg('Email address is required.');
          setIsSubmitting(false);
          return;
        }
        // Simulating robust auth backend validation
        const isUserRole = form.email.toLowerCase().includes('admin') ? 'admin' : 'client';
        const ok = await login(form.email, isUserRole);
        if (ok) {
          onNavigate('/dashboard');
        }
      } else if (activeMode === 'signup') {
        if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
          setErrorMsg('All parameters are required to configure a private sandbox node.');
          setIsSubmitting(false);
          return;
        }
        const ok = await signup(form.name, form.email, form.company);
        if (ok) {
          onNavigate('/dashboard');
        }
      } else {
        // Forgot password simulation
        if (!form.email.trim()) {
          setErrorMsg('Please specify your corporate email address.');
          setIsSubmitting(false);
          return;
        }
        alert(`Secure reset instructions successfully dispatched to ${form.email}.`);
        setActiveMode('login');
      }
    } catch (err) {
      setErrorMsg('Critical sandbox error. Please retry or contact system liaison.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background visual soft light orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-electric-blue/30 relative space-y-6">

        {/* Anti-spam secure icon */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-electric-blue" />
          SSL Session Secure
        </div>

        {/* Dynamic Headings */}
        <div className="text-center space-y-1">
          <h2 className="text-xl font-black text-white uppercase tracking-wider">
            {activeMode === 'login' ? 'Access Client Portal' : activeMode === 'signup' ? 'Initiate Node Registry' : 'Secure Core Recovery'}
          </h2>
          <p className="text-xs text-gray-400">
            {activeMode === 'login' ? 'Input verified credentials to view your cognitive dashboards.' :
             activeMode === 'signup' ? 'Provision a private SQL sandbox schema for your operations.' :
             'Request password dispatch to your corporate registered inbox.'}
          </p>
        </div>

        {/* Common Alert Box */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {activeMode === 'signup' && (
            <>
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Admin Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Marcus Aurelius"
                  className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
                />
              </div>

              {/* Company */}
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Company / Entity</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="GrowthAI Corporate"
                  className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
                />
              </div>
            </>
          )}

          {/* Email Address */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Corporate Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="marcus@growthaiagents.com"
              className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
            />
          </div>

          {activeMode !== 'forgot' && (
            /* Password Input */
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Private Password</label>
                {activeMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setActiveMode('forgot')}
                    className="text-[9px] text-electric-blue font-bold uppercase hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
              />
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-electric-blue via-blue-600 to-indigo-700 text-black text-xs font-black uppercase tracking-wider rounded-xl hover:scale-101 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                VERIFYING AGENT INSTANCE...
              </>
            ) : activeMode === 'login' ? (
              'ENTER CLIENT PORTAL'
            ) : activeMode === 'signup' ? (
              'PROVISION NOW'
            ) : (
              'DISPATCH RECOVERY LINK'
            )}
          </button>

        </form>

        {/* Tab Toggle Bottom links */}
        <div className="pt-4 border-t border-obsidian-border/50 text-center text-xs text-gray-400">
          {activeMode === 'login' ? (
            <p>
              New corporate partner?{' '}
              <button
                type="button"
                onClick={() => setActiveMode('signup')}
                className="text-electric-blue font-bold hover:underline"
              >
                Provision a Node Sandbox
              </button>
            </p>
          ) : (
            <p>
              Already established private schema?{' '}
              <button
                type="button"
                onClick={() => setActiveMode('login')}
                className="text-electric-blue font-bold hover:underline"
              >
                Sign In
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
