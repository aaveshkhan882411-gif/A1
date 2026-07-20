import React, { useState } from 'react';
import { Menu, X, Cpu, ChevronRight, LogOut, LayoutDashboard, User } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  currentUser: any;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, currentUser, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'AI Agents', path: '/ai-agents' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-obsidian-border bg-[#06090F]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Brand Section */}
          <div className="flex items-center cursor-pointer" onClick={() => handleLinkClick('/')}>
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-obsidian-lighter border border-electric-blue/40 neon-box-glow">
                <Cpu className="w-5 h-5 text-electric-blue animate-pulse" />
                <div className="absolute inset-0 rounded-lg bg-electric-blue/5 animate-ping" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-white to-electric-blue bg-clip-text text-transparent">
                  GROWTHAI
                </span>
                <span className="text-[9px] text-electric-blue tracking-widest font-semibold uppercase -mt-1">
                  AGENTS
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`relative text-sm font-medium transition-colors duration-300 py-1 hover:text-electric-blue ${
                    isActive ? 'text-electric-blue' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-electric-blue shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop Call to Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLinkClick('/dashboard')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-obsidian-lighter border border-electric-blue/20 hover:border-electric-blue/50 text-xs font-semibold text-white transition-all"
                >
                  <LayoutDashboard className="w-4 h-4 text-electric-blue" />
                  Client Portal
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 text-xs text-gray-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLinkClick('/login')}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Client Login
                </button>
                <button
                  onClick={() => handleLinkClick('/pricing')}
                  className="relative group overflow-hidden px-5 py-2.5 rounded-lg bg-gradient-to-r from-electric-blue/20 to-blue-600/20 border border-electric-blue/50 hover:border-electric-blue text-xs font-bold text-electric-blue tracking-wide uppercase transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-electric-blue to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  Deploy Workforce Now
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburguer Menu */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-obsidian-lighter transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-obsidian-border bg-[#06090F]/98 transition-all duration-300">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-all ${
                    isActive
                      ? 'text-electric-blue bg-electric-blue/10 border-l-2 border-electric-blue'
                      : 'text-gray-300 hover:text-white hover:bg-obsidian-lighter'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="pt-4 border-t border-obsidian-border px-3">
              {currentUser ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 py-2 text-sm text-gray-400">
                    <User className="w-5 h-5 text-electric-blue" />
                    <span>{currentUser.name} ({currentUser.company})</span>
                  </div>
                  <button
                    onClick={() => handleLinkClick('/dashboard')}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-electric-blue/10 border border-electric-blue/30 text-sm font-bold text-electric-blue"
                  >
                    <span>Go to Client Portal</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-400 font-medium hover:bg-red-500/10 rounded-lg transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => handleLinkClick('/login')}
                    className="block w-full text-center px-4 py-3 rounded-lg border border-obsidian-border text-sm font-medium text-gray-300 hover:text-white"
                  >
                    Client Login
                  </button>
                  <button
                    onClick={() => handleLinkClick('/pricing')}
                    className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-electric-blue/20 to-blue-500/20 border border-electric-blue/50 text-sm font-bold text-electric-blue"
                  >
                    Deploy Workforce Now
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};
