import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Cpu, User, Check, AlertCircle } from 'lucide-react';
import { useAppState } from '../lib/state';

export const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [handoffRequested, setHandoffRequested] = useState(false);

  const { conversations, addConversationMessage, startNewConversation } = useAppState();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested Prompts
  const suggestedPrompts = [
    "How quickly can I deploy?",
    "Book a customized AI agent demo",
    "What CRM platforms do you support?",
    "Calculate my potential ROI"
  ];

  // Auto-Scroll to bottom of active conversation
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, isOpen, activeConvoId, isTyping]);

  const activeConvo = conversations.find(c => c.id === activeConvoId);

  const handleOpenToggle = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Initialize first welcome conversation if none active
      if (!activeConvoId) {
        const convoId = startNewConversation('Visitor App Session');
        setActiveConvoId(convoId);

        // Let assistant greeting trigger shortly after
        setIsTyping(true);
        setTimeout(() => {
          addConversationMessage(convoId, 'agent', "Welcome to GrowthAI Agents! 🚀 I'm your dedicated cognitive concierge. Let's maximize your conversions. How can I accelerate your sales pipeline today?");
          setIsTyping(false);
        }, 1200);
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

    // Trigger typing state
    setIsTyping(true);

    // Dynamic professional response generator based on keywords
    setTimeout(() => {
      let response = "That sounds like a powerful initiative! Our platform is perfectly configured to streamline that exact automation flow. Would you like our senior engineering team to map this out during a custom session?";
      const lowerText = textToSend.toLowerCase();

      if (lowerText.includes('deploy') || lowerText.includes('quick')) {
        response = "Standard cognitive agents can be customized and deployed in under 12 minutes! Custom CRM connections or Voice agents typically transition to production in 2-3 business days.";
      } else if (lowerText.includes('demo') || lowerText.includes('book') || lowerText.includes('schedule')) {
        response = "I'd love to lock in a personalized demo for you! Let's schedule an enterprise session. Go ahead and look at our integrated contact section or leave your target calendar details here.";
      } else if (lowerText.includes('crm') || lowerText.includes('integrate') || lowerText.includes('whatsapp')) {
        response = "We support state-of-the-art bidirectional synchronization with Salesforce, HubSpot, Zoho, WhatsApp, Email pipelines, and secure enterprise webhooks natively.";
      } else if (lowerText.includes('roi') || lowerText.includes('pricing') || lowerText.includes('cost')) {
        response = "Our client data shows an average conversion uptick of 42% and 80%+ operational cost savings. We offer Standard ($1,500/mo), Premium ($2,500/mo) and custom Enterprise architecture packages depending on query volume.";
      } else if (lowerText.includes('handoff') || lowerText.includes('human') || lowerText.includes('talk to a person')) {
        setHandoffRequested(true);
        response = "Understood. Activating secure human override protocol... 🚨 One of our enterprise success specialists is stepping in to oversee this session now. Hang tight!";
      }

      addConversationMessage(activeConvoId, 'agent', response);
      setIsTyping(false);
    }, 1500);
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

      {/* Floating Chat Container */}
      {isOpen && (
        <div className="absolute bottom-18 right-0 w-[350px] sm:w-[400px] h-[550px] rounded-2xl glass-panel border border-electric-blue/40 flex flex-col shadow-[0_15px_40px_rgba(0,240,255,0.15)] overflow-hidden animate-slide-up">

          {/* Header */}
          <div className="p-4 bg-[#0E131F]/90 border-b border-obsidian-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-obsidian-lighter border border-electric-blue/35">
                <Cpu className="w-4 h-4 text-electric-blue animate-pulse" />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-black" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white tracking-wide">GrowthAI Live Concierge</h3>
                <span className="text-[10px] text-emerald-400">Online & ready to accelerate</span>
              </div>
            </div>
            {handoffRequested && (
              <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Handoff Active
              </span>
            )}
          </div>

          {/* Active Chat Conversation Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-obsidian/45">
            {activeConvo && activeConvo.messages.map((msg) => {
              const isAgent = msg.sender === 'agent';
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
                      <span className="block text-[8px] text-gray-500 mt-1.5 text-right">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Simulated typing animation */}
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
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Prompts Grid */}
          {!isTyping && activeConvo && activeConvo.messages.length <= 2 && (
            <div className="px-4 py-2 bg-obsidian-light border-t border-obsidian-border grid grid-cols-2 gap-1.5">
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

          {/* Chat Inputs */}
          <div className="p-3 bg-obsidian-light border-t border-obsidian-border flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="Ask anything or request handoff..."
              className="flex-1 px-3 py-2.5 rounded-lg bg-obsidian border border-obsidian-border text-xs focus:outline-none focus:border-electric-blue transition-colors text-white"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="p-2.5 rounded-lg bg-gradient-to-r from-electric-blue to-blue-600 text-black hover:scale-105 transition-all"
            >
              <Send className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
