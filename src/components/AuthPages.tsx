import React, { useState } from 'react';
import { useAppState } from '../lib/state';
import { ShieldCheck, UserCheck, AlertTriangle, Key, HelpCircle, ArrowLeft, CheckCircle } from 'lucide-react';

interface AuthPagesProps {
  onNavigate: (path: string) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({ onNavigate }) => {
  const { login, signup } = useAppState();

  const [activeMode, setActiveMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'client'>('client');
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      if (activeMode === 'login') {
        if (!form.email.trim()) {
          setErrorMsg('Email address is required.');
          setIsSubmitting(false);
          return;
        }
        if (!form.password.trim()) {
          setErrorMsg('Secure password is required.');
          setIsSubmitting(false);
          return;
        }

        // Simulating authentication role override
        const roleToAssign = form.email.toLowerCase().includes('admin') ? 'admin' : selectedRole;
        const ok = await login(form.email, roleToAssign);
        if (ok) {
          onNavigate('/dashboard');
        }
      } else if (activeMode === 'signup') {
        if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
          setErrorMsg('All parameters are required to configure a private sandbox node.');
          setIsSubmitting(false);
          return;
        }
        if (form.password !== form.confirmPassword) {
          setErrorMsg('Password confirmation does not match original security key.');
          setIsSubmitting(false);
          return;
        }

        // Custom state signup handles registration
        const ok = await signup(form.name, form.email, form.company);
        if (ok) {
          // Keep role in temporary memory session
          const userStr = localStorage.getItem('gai_user');
          if (userStr) {
            const parsed = JSON.parse(userStr);
            parsed.role = selectedRole; // Apply role toggle
            localStorage.setItem('gai_user', JSON.stringify(parsed));
          }
          onNavigate('/dashboard');
        }
      } else if (activeMode === 'forgot') {
        if (!form.email.trim()) {
          setErrorMsg('Please specify your corporate email address.');
          setIsSubmitting(false);
          return;
        }
        // Simulate sending a reset code and transitioning to reset state
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSuccessMsg(`Secure password reset token dispatched to ${form.email}.`);
        setTimeout(() => {
          setActiveMode('reset');
          setSuccessMsg('');
        }, 1500);
      } else {
        // Reset password mode
        if (!form.password.trim() || form.password.length < 6) {
          setErrorMsg('Password must be at least 6 characters in length.');
          setIsSubmitting(false);
          return;
        }
        if (form.password !== form.confirmPassword) {
          setErrorMsg('Security key confirmation mismatch.');
          setIsSubmitting(false);
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSuccessMsg('Your system password was successfully updated and hardened. Try logging in now.');
        setTimeout(() => {
          setActiveMode('login');
          setSuccessMsg('');
          setErrorMsg('');
        }, 1800);
      }
    } catch (err) {
      setErrorMsg('Critical sandbox error. Please retry or contact system liaison.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 relative overflow-hidden bg-[#06090F]">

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
            {activeMode === 'login' ? 'Access Client Portal' :
             activeMode === 'signup' ? 'Initiate Node Registry' :
             activeMode === 'forgot' ? 'Secure Core Recovery' :
             'Reset Credentials'}
          </h2>
          <p className="text-xs text-gray-400">
            {activeMode === 'login' ? 'Input verified credentials to view your cognitive dashboards.' :
             activeMode === 'signup' ? 'Provision a private SQL sandbox schema for your operations.' :
             activeMode === 'forgot' ? 'Request password dispatch to your corporate registered inbox.' :
             'Create a secure new password for your administration node.'}
          </p>
        </div>

        {/* Common Alert Boxes */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg flex items-center gap-2 animate-fade-in">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Explicit Role Toggle Selector */}
        {(activeMode === 'login' || activeMode === 'signup') && (
          <div className="space-y-1.5">
            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Select Sandbox Access Role</label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-obsidian-light/60 rounded-xl border border-obsidian-border">
              <button
                type="button"
                onClick={() => setSelectedRole('client')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedRole === 'client'
                    ? 'bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Client Portal Role
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('admin')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedRole === 'admin'
                    ? 'bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Admin Network Role
              </button>
            </div>
            {selectedRole === 'admin' && (
              <p className="text-[9px] text-amber-400 italic text-center mt-1">
                ⚠️ Admin role unlocks CRM pipeline controls, global webhooks, and full database auditing logs.
              </p>
            )}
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

          {activeMode !== 'reset' && (
            /* Email Address */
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
          )}

          {activeMode !== 'forgot' && (
            /* Password Input */
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                  {activeMode === 'reset' ? 'Create Secure Password' : 'Private Password'}
                </label>
                {activeMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMode('forgot');
                      setErrorMsg('');
                      setSuccessMsg('');
                    }}
                    className="text-[9px] text-electric-blue font-bold uppercase hover:underline flex items-center gap-1"
                  >
                    <HelpCircle className="w-3 h-3" /> Forgot Password?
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

          {(activeMode === 'signup' || activeMode === 'reset') && (
            /* Confirm Password Input */
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Confirm Password</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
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
                PROCESSING SECURITY CRYPTO CORE...
              </>
            ) : activeMode === 'login' ? (
              'ENTER CLIENT PORTAL'
            ) : activeMode === 'signup' ? (
              'PROVISION NOW'
            ) : activeMode === 'forgot' ? (
              'DISPATCH RECOVERY TOKENS'
            ) : (
              'COMMIT NEW PASSWORD'
            )}
          </button>

        </form>

        {/* Tab Toggle Bottom links */}
        <div className="pt-4 border-t border-obsidian-border/50 text-center text-xs text-gray-400 flex flex-col gap-2">
          {activeMode === 'login' ? (
            <p>
              New corporate partner?{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveMode('signup');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-electric-blue font-bold hover:underline"
              >
                Provision a Node Sandbox
              </button>
            </p>
          ) : activeMode === 'signup' ? (
            <p>
              Already established private schema?{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveMode('login');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-electric-blue font-bold hover:underline"
              >
                Sign In
              </button>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveMode('login');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="text-gray-400 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Secure Portal Access
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
