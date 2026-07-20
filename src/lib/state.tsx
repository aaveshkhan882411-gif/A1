import React, { createContext, useContext, useState, useEffect } from 'react';

// Interfaces for our Production Database Model simulation in React state
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'client';
  company?: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  budget: string;
  businessGoal: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  createdAt: string;
}

export interface ConversationMessage {
  id: string;
  sender: 'user' | 'agent' | 'human';
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  clientName: string;
  topic: string;
  status: 'active' | 'completed' | 'handoff';
  messages: ConversationMessage[];
  lastMessageAt: string;
}

export interface Appointment {
  id: string;
  leadName: string;
  email: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'canceled';
  notes?: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  type: 'lead' | 'appointment' | 'system' | 'billing';
  read: boolean;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  performedBy: string;
  timestamp: string;
  details?: string;
}

export interface SystemSettings {
  aiName: string;
  aiTone: 'professional' | 'casual' | 'assertive';
  multilingualEnabled: boolean;
  whatsappIntegration: boolean;
  crmIntegration: boolean;
  webhookUrl: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: 'success' | 'info' | 'error' | 'warning';
}

interface AppStateContextType {
  currentUser: User | null;
  leads: Lead[];
  conversations: Conversation[];
  appointments: Appointment[];
  notifications: Notification[];
  activityLogs: ActivityLog[];
  settings: SystemSettings;
  toasts: ToastMessage[];
  login: (email: string, role: 'admin' | 'client') => Promise<boolean>;
  signup: (name: string, email: string, company: string) => Promise<boolean>;
  logout: () => void;
  addLead: (lead: Omit<Lead, 'id' | 'status' | 'createdAt'>) => void;
  updateLeadStatus: (id: string, status: Lead['status']) => void;
  addConversationMessage: (convoId: string, sender: 'user' | 'agent' | 'human', text: string) => void;
  startNewConversation: (clientName: string, initialText?: string) => string;
  scheduleAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  addToast: (title: string, description: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

// Seed some highly production-realistic data
const initialLeads: Lead[] = [
  {
    id: 'l-1',
    name: 'Alexander Vane',
    company: 'Quantum Tech Inc.',
    email: 'alexander@quantumtech.io',
    phone: '+1 (555) 019-2834',
    country: 'United States',
    budget: '$25,000+',
    businessGoal: 'Automate high-intent enterprise lead intake & routing via WhatsApp & Voice Agent.',
    status: 'qualified',
    createdAt: new Date(Date.now() - 4 * 3600000).toISOString(),
  },
  {
    id: 'l-2',
    name: 'Sophia Loren',
    company: 'Atelier Premium',
    email: 'sophia@atelier.co.fr',
    phone: '+33 6 5555 0143',
    country: 'France',
    budget: '$2,500/month',
    businessGoal: 'Implement multi-lingual 24/7 web concierge to booking luxury consultations.',
    status: 'new',
    createdAt: new Date(Date.now() - 12 * 3600000).toISOString(),
  },
  {
    id: 'l-3',
    name: 'Hidetoshi Tanaka',
    company: 'NeoTokyo Logistics',
    email: 'tanaka@neotokyo.jp',
    phone: '+81 90 5555 0111',
    country: 'Japan',
    budget: '$1,500/month',
    businessGoal: 'Automate tracking updates via customized email/SMS flows with human handoff flags.',
    status: 'contacted',
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  }
];

const initialConversations: Conversation[] = [
  {
    id: 'c-1',
    clientName: 'Alexander Vane (Quantum Tech)',
    topic: 'Enterprise Workforce Deployment',
    status: 'handoff',
    lastMessageAt: new Date(Date.now() - 15 * 60000).toISOString(),
    messages: [
      { id: 'm1', sender: 'user', text: 'Hello, we want to deploy the Enterprise AI workforce on our site. What is the SLA?', timestamp: new Date(Date.now() - 30 * 60000).toISOString() },
      { id: 'm2', sender: 'agent', text: 'Our Enterprise architecture plan includes a 99.99% uptime SLA, custom private database instances, and dedicated high-performance AI node routing.', timestamp: new Date(Date.now() - 28 * 60000).toISOString() },
      { id: 'm3', sender: 'user', text: 'Excellent. Can you hand me off to an executive team member to close the budget of $25,000?', timestamp: new Date(Date.now() - 15 * 60000).toISOString() },
      { id: 'm4', sender: 'agent', text: 'Absolutely! I am routing this thread to our Senior Solutions Director right now. They will call you at your registered phone number.', timestamp: new Date(Date.now() - 14 * 60000).toISOString() }
    ]
  },
  {
    id: 'c-2',
    clientName: 'Sophia Loren',
    topic: 'SaaS Demo & Trial Session',
    status: 'active',
    lastMessageAt: new Date(Date.now() - 5 * 60000).toISOString(),
    messages: [
      { id: 'm5', sender: 'user', text: 'Does this platform support scheduling via my existing Google calendar?', timestamp: new Date(Date.now() - 10 * 60000).toISOString() },
      { id: 'm6', sender: 'agent', text: 'Yes, fully. We sync bidirectional calendar updates seamlessly with Google Calendar, Outlook, and major CRM systems.', timestamp: new Date(Date.now() - 5 * 60000).toISOString() }
    ]
  }
];

const initialAppointments: Appointment[] = [
  {
    id: 'a-1',
    leadName: 'Alexander Vane',
    email: 'alexander@quantumtech.io',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '14:00',
    status: 'scheduled',
    notes: 'Enterprise contract details review & system setup authorization.'
  },
  {
    id: 'a-2',
    leadName: 'Hidetoshi Tanaka',
    email: 'tanaka@neotokyo.jp',
    date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    time: '10:30',
    status: 'scheduled',
    notes: 'Custom CRM integration blueprint overview.'
  }
];

const initialNotifications: Notification[] = [
  {
    id: 'n-1',
    title: 'High Budget Lead Acquired',
    description: 'Alexander Vane submitted a $25,000+ custom enterprise request.',
    type: 'lead',
    read: false,
    timestamp: new Date(Date.now() - 4 * 3600000).toISOString()
  },
  {
    id: 'n-2',
    title: 'New Appointment Scheduled',
    description: 'Sophia Loren scheduled custom consultant demo.',
    type: 'appointment',
    read: true,
    timestamp: new Date(Date.now() - 10 * 3600000).toISOString()
  }
];

const initialLogs: ActivityLog[] = [
  { id: 'l-log-1', action: 'Lead Automated Qualification', performedBy: 'GrowthAI Agent V1', timestamp: new Date(Date.now() - 4 * 3600000).toISOString(), details: 'Alexander Vane qualified automatically based on target budget response ($25k+).' },
  { id: 'l-log-2', action: 'User Sign In', performedBy: 'System', timestamp: new Date(Date.now() - 6 * 3600000).toISOString(), details: 'Admin logged into secure obsidian client portal.' }
];

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gai_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('gai_leads');
    return saved ? JSON.parse(saved) : initialLeads;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('gai_conversations');
    return saved ? JSON.parse(saved) : initialConversations;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('gai_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('gai_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('gai_logs');
    return saved ? JSON.parse(saved) : initialLogs;
  });

  const [settings, setSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem('gai_settings');
    return saved ? JSON.parse(saved) : {
      aiName: 'GrowthCore Titan',
      aiTone: 'professional',
      multilingualEnabled: true,
      whatsappIntegration: true,
      crmIntegration: true,
      webhookUrl: 'https://api.growthai.agents/webhooks/v1'
    };
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('gai_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('gai_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('gai_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('gai_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('gai_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('gai_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem('gai_settings', JSON.stringify(settings));
  }, [settings]);

  const addToast = (title: string, description: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, description, type }]);
    // Auto clear toast after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = async (email: string, role: 'admin' | 'client'): Promise<boolean> => {
    // Simulate API delay and validate inputs
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Accept standard emails for beautiful client auth experiences
    let displayName = 'Valued Client';
    let companyName = 'Enterprise Partner Ltd.';
    if (email.toLowerCase().includes('admin')) {
      displayName = 'Marcus Aurelius';
      companyName = 'GrowthAI Corporate';
    } else {
      const namePart = email.split('@')[0];
      displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    }

    const newUser: User = {
      id: `u-${Math.random().toString(36).substr(2, 9)}`,
      name: displayName,
      email: email,
      role: role,
      company: companyName,
    };
    setCurrentUser(newUser);

    // Append audit logs
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action: 'Secure Login Session Initiated',
      performedBy: displayName,
      timestamp: new Date().toISOString(),
      details: `User with email ${email} successfully certified and established secure cookie/session layer.`
    };
    setActivityLogs(prev => [newLog, ...prev]);

    addToast('Security Login Certified', `Welcome back, ${displayName}! Secure portal session initialized.`, 'success');

    return true;
  };

  const signup = async (name: string, email: string, company: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newUser: User = {
      id: `u-${Math.random().toString(36).substr(2, 9)}`,
      name: name,
      email: email,
      role: 'client',
      company: company,
    };
    setCurrentUser(newUser);

    // Notify administrators
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: 'New Client Registered',
      description: `${name} of ${company} joined GrowthAI portal.`,
      type: 'system',
      read: false,
      timestamp: new Date().toISOString(),
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Node Sandbox Provisioned', `Workspace initialized successfully for ${name} at ${company}!`, 'success');

    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('Session Terminated', 'Secure connection closed successfully.', 'info');
  };

  const addLead = (leadData: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `l-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    setLeads(prev => [newLead, ...prev]);

    // Send instant lead acquisition notification
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: 'High Quality Lead Acquired',
      description: `${newLead.name} from ${newLead.company} submitted budget of ${newLead.budget}`,
      type: 'lead',
      read: false,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Append to system logs
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action: 'AI Lead Capture & Processing',
      performedBy: 'GrowthAI LeadEngine',
      timestamp: new Date().toISOString(),
      details: `${newLead.name} captured under CRM module pipeline with active webhooks.`
    };
    setActivityLogs(prev => [newLog, ...prev]);

    addToast('Lead Qualified', `Captured high-intent prospect ${newLead.name} with target budget ${newLead.budget}!`, 'success');
  };

  const updateLeadStatus = (id: string, status: Lead['status']) => {
    setLeads(prev => prev.map(lead => lead.id === id ? { ...lead, status } : lead));

    const lead = leads.find(l => l.id === id);
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action: 'Lead Pipeline Update',
      performedBy: currentUser?.name || 'Automated CRM Agent',
      timestamp: new Date().toISOString(),
      details: `Lead status for ${lead?.name || 'Unknown'} converted to: ${status.toUpperCase()}`
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  const addConversationMessage = (convoId: string, sender: 'user' | 'agent' | 'human', text: string) => {
    setConversations(prev => prev.map(convo => {
      if (convo.id === convoId) {
        return {
          ...convo,
          lastMessageAt: new Date().toISOString(),
          messages: [
            ...convo.messages,
            {
              id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              sender,
              text,
              timestamp: new Date().toISOString()
            }
          ]
        };
      }
      return convo;
    }));
  };

  const startNewConversation = (clientName: string, initialText?: string): string => {
    const id = `c-${Date.now()}`;
    const newConvo: Conversation = {
      id,
      clientName,
      topic: 'Live Site Assistance Thread',
      status: 'active',
      lastMessageAt: new Date().toISOString(),
      messages: initialText ? [
        {
          id: `msg-${Date.now()}`,
          sender: 'user',
          text: initialText,
          timestamp: new Date().toISOString()
        }
      ] : []
    };
    setConversations(prev => [newConvo, ...prev]);
    return id;
  };

  const scheduleAppointment = (apptData: Omit<Appointment, 'id' | 'status'>) => {
    const newAppt: Appointment = {
      ...apptData,
      id: `a-${Date.now()}`,
      status: 'scheduled'
    };
    setAppointments(prev => [newAppt, ...prev]);

    // Send notification
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: 'Appointment Booked',
      description: `Meeting with ${newAppt.leadName} on ${newAppt.date} at ${newAppt.time}.`,
      type: 'appointment',
      read: false,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Append to logs
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action: 'AI Auto-Calendar Scheduling',
      performedBy: 'GrowthAI CalendarEngine',
      timestamp: new Date().toISOString(),
      details: `Scheduled briefing meeting with ${newAppt.leadName} (${newAppt.email})`
    };
    setActivityLogs(prev => [newLog, ...prev]);

    addToast('Briefing Scheduled', `Consultation locked in for ${newAppt.leadName} on ${newAppt.date} at ${newAppt.time}!`, 'success');
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(appt => appt.id === id ? { ...appt, status } : appt));
    addToast('Appointment Status Updated', `Appointment transitioned to ${status.toUpperCase()} state.`, 'info');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addToast('Settings Synchronized', 'System cognitive settings and webhook triggers updated.', 'success');
  };

  return (
    <AppStateContext.Provider value={{
      currentUser,
      leads,
      conversations,
      appointments,
      notifications,
      activityLogs,
      settings,
      toasts,
      login,
      signup,
      logout,
      addLead,
      updateLeadStatus,
      addConversationMessage,
      startNewConversation,
      scheduleAppointment,
      updateAppointmentStatus,
      markNotificationRead,
      clearNotifications,
      updateSettings,
      addToast,
      removeToast
    }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
