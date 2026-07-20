import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Cpu, User, Check, AlertCircle, Calendar, Sparkles } from 'lucide-react';
import { useAppState } from '../lib/state';
import { growthAiApi } from '../lib/api';

export const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [handoffRequested, setHandoffRequested] = useState(false);

  // Inline Scheduler State
  const [showChatScheduler, setShowChatScheduler] = useState(false);
  const [schedulerForm, setSchedulerForm] = useState({
    email: '',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '14:00',
    notes: 'Booked via floating chat concierge playground'
  });

  const { conversations, addConversationMessage, startNewConversation, settings, scheduleAppointment } = useAppState();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested Prompts
  const suggestedPrompts = [
    "How quickly can I deploy?",
    "Book an AI agent demo",
    "What CRM platforms do you support?",
    "Calculate my potential ROI"
  ];

  // Auto-Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, isOpen, activeConvoId, isTyping, showChatScheduler]);

  const activeConvo = conversations.find(c => c.id === activeConvoId);

  const handleOpenToggle = () => {
    if (!isOpen) {
      setIsOpen(true);
      if (!activeConvoId) {
        const convoId = startNewConversation('Visitor Live Concierge');
        setActiveConvoId(convoId);

        setIsTyping(true);
        setTimeout(() => {
          addConversationMessage(convoId, 'agent', `Hello! 🚀 I'm ${settings.aiName}, your cognitive concierge tuned to an ${settings.aiTone} tone profile. Ask me anything to automate your pipeline!`);
          setIsTyping(false);
        }, 1000);
      }
    } else {
      setIsOpen(false);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || !activeConvoId) return;

    // Send user message
    addConversationMessage(activeConvoId, 'user', textToSend);
    setInputText('');
    setIsTyping(true);

    try {
      // Query our new backend cognitive thinking engine API!
      const botTone = settings.aiTone || 'professional';
      const result = await growthAiApi.askCognitiveAi(textToSend, botTone);

      setIsTyping(false);
      addConversationMessage(activeConvoId, 'agent', result.response);

      // Handle qualified high budget flags
      if (result.qualifies) {
        setTimeout(() => {
          addConversationMessage(activeConvoId, 'agent', "⚠️ COGNITIVE SYSTEM NOTATION: Your enterprise scale target budget qualifies for priority sandbox resources. Fast-tracking this session node.");
        }, 800);
      }

      // Handle automated scheduler trigger
      if (result.booked) {
        setTimeout(() => {
          setShowChatScheduler(true);
        }, 1200);
      }
    } catch (e) {
      setIsTyping(false);
      addConversationMessage(activeConvoId, 'agent', "I'm experiencing a quick memory optimization. Let's try again shortly!");
    }
  };

  const handleInlineScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulerForm.email) {
      alert("Please specify your secure email node.");
      return;
    }

    scheduleAppointment({
      leadName: 'Concierge Lead ' + schedulerForm.email.split('@')[0],
      email: schedulerForm.email,
      date: schedulerForm.date,
      time: schedulerForm.time,
      notes: schedulerForm.notes
    });

    if (activeConvoId) {
      addConversationMessage(activeConvoId, 'agent', `🗓️ Success! I have automatically staged our custom briefing for you on ${schedulerForm.date} at ${schedulerForm.time}. Secure confirmation dispatched to ${schedulerForm.email}!`);
    }

    setShowChatScheduler(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Trigger Button */}
      <button
        onClick={handleOpenToggle}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-electric-blue via-blue-600 to-indigo-700 text-black font-extrabold hover:scale-105 shadow-[0_0_20px_rgba(0,240,255,0.45)] transition-all cursor-pointer group"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 text-[#06090F]" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-teal-400 text-[9px] text-black font-extrabold flex items-center justify-center">1</span>
            </span>
          </>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="absolute bottom-18 right-0 w-[350px] sm:w-[400px] h-[550px] rounded-2xl glass-panel border border-electric-blue/40 flex flex-col shadow-[0_15px_40px_rgba(0,240,255,0.15)] overflow-hidden animate-slide-up text-white">

          {/* Header */}
          <div className="p-4 bg-[#0E131F]/90 border-b border-obsidian-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-obsidian-lighter border border-electric-blue/35">
                <Cpu className="w-4 h-4 text-electric-blue animate-pulse" />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-black" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white tracking-wide">{settings.aiName} Concierge</h3>
                <span className="text-[10px] text-emerald-400 font-semibold">Tuned to {settings.aiTone} tone</span>
              </div>
            </div>
            {handoffRequested && (
              <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 flex items-center gap-1 font-bold uppercase">
                <AlertCircle className="w-3 h-3" /> Handoff Active
              </span>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-obsidian/45">
            {activeConvo && activeConvo.messages.map((msg) => {
              const isAgent = msg.sender === 'agent' || msg.sender === 'human';
              return (
                <div key={msg.id} className={`flex ${isAgent ? 'justify-start' : 'justify-end'} animate-fade-in`}>
                  <div className={`flex gap-2 max-w-[85%] ${isAgent ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs shrink-0 border ${
                      isAgent ? 'bg-obsidian-lighter border-electric-blue/30 text-electric-blue' : 'bg-electric-blue/15 border-electric-blue/40 text-white'
                    }`}>
                      {isAgent ? <Cpu className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                      isAgent
                        ? 'bg-[#0E131F]/90 text-gray-200 border border-obsidian-border rounded-tl-none'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-tr-none'
                    }`}>
                      {msg.text}
                      <span className="block text-[8px] text-gray-500 mt-1.5 text-right font-semibold">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bouncing Dots typing simulation */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-md bg-obsidian-lighter border border-electric-blue/30 flex items-center justify-center text-xs">
                    <Cpu className="w-3.5 h-3.5 text-electric-blue animate-spin" />
                  </div>
                  <div className="p-3 bg-[#0E131F] border border-obsidian-border rounded-xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Inline Scheduler Trigger Form */}
            {showChatScheduler && (
              <div className="p-4 bg-[#080C14] border border-electric-blue/30 rounded-xl space-y-3.5 animate-scale-up text-xs">
                <h4 className="font-extrabold text-white flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-electric-blue" />
                  Configure consultation slot
                </h4>
                <form onSubmit={handleInlineScheduleSubmit} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase font-bold">Secure Email Node</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@infinitycorp.co"
                      value={schedulerForm.email}
                      onChange={(e) => setSchedulerForm({ ...schedulerForm, email: e.target.value })}
                      className="w-full bg-obsidian border border-obsidian-border rounded-lg p-2.5 text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-gray-500 uppercase font-bold">Target Date</label>
                      <input
                        type="date"
                        required
                        value={schedulerForm.date}
                        onChange={(e) => setSchedulerForm({ ...schedulerForm, date: e.target.value })}
                        className="w-full bg-obsidian border border-obsidian-border rounded-lg p-2 text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-gray-500 uppercase font-bold">Time slot</label>
                      <input
                        type="time"
                        required
                        value={schedulerForm.time}
                        onChange={(e) => setSchedulerForm({ ...schedulerForm, time: e.target.value })}
                        className="w-full bg-obsidian border border-obsidian-border rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-grow py-2 bg-gradient-to-r from-electric-blue to-blue-600 text-black font-extrabold text-[10px] uppercase rounded hover:scale-103 transition-all cursor-pointer"
                    >
                      Book Free Consultation Slot
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowChatScheduler(false)}
                      className="px-2 py-2 bg-obsidian-light border border-obsidian-border text-white text-[10px] rounded hover:text-red-400"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested prompts shortcut */}
          {!isTyping && !showChatScheduler && activeConvo && activeConvo.messages.length <= 2 && (
            <div className="px-4 py-2 bg-obsidian-light border-t border-obsidian-border grid grid-cols-2 gap-1.5 shrink-0">
              {suggestedPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  className="p-2 text-left bg-obsidian text-[10px] text-gray-400 hover:text-electric-blue border border-obsidian-border hover:border-electric-blue/40 rounded-lg transition-colors leading-tight"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* User TextInput */}
          <div className="p-3 bg-obsidian-light border-t border-obsidian-border flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="Query standard pricing, support systems..."
              className="flex-1 px-3 py-2.5 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="p-2.5 rounded-lg bg-gradient-to-r from-electric-blue to-blue-600 text-black hover:scale-105 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
