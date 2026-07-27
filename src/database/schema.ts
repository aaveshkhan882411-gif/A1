export interface DBRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  version: number;
}

// 1. ORGANIZATIONS & TEAMS
export interface Organization extends DBRecord {
  name: string;
  slug: string;
  status: 'active' | 'suspended' | 'canceled';
}

export interface Team extends DBRecord {
  organizationId: string;
  name: string;
}

// 2. USERS, ROLES & PERMISSIONS
export interface User extends DBRecord {
  organizationId: string;
  teamId?: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'super_admin' | 'admin' | 'support_staff' | 'sales_staff' | 'customer' | 'team_member';
  status: 'active' | 'pending' | 'suspended';
  languagePreference: string;
  avatarUrl?: string;
}

export interface Permission extends DBRecord {
  name: string;
  description: string;
}

export interface RolePermission extends DBRecord {
  role: string;
  permissionId: string;
}

// 3. BUSINESS CUSTOMERS & PROFILES
export interface Customer extends DBRecord {
  organizationId: string;
  name: string;
  email: string;
  phone?: string;
  status: 'lead' | 'opportunity' | 'customer' | 'lost';
}

export interface BusinessProfile extends DBRecord {
  organizationId: string;
  companyName: string;
  industry: string;
  scaleBudget: string;
  primaryObjective: string;
}

// 4. AI AGENTS, CONFIGURATIONS & KNOWLEDGE BASE
export interface AIAgent extends DBRecord {
  organizationId: string;
  name: string;
  type: string;
  status: 'active' | 'paused';
}

export interface AIConfiguration extends DBRecord {
  agentId: string;
  tone: 'professional' | 'casual' | 'assertive';
  systemContext: string;
  accuracyThreshold: number;
}

export interface KnowledgeBase extends DBRecord {
  organizationId: string;
  topic: string;
  content: string;
}

export interface UploadedDocument extends DBRecord {
  organizationId: string;
  filename: string;
  sizeBytes: number;
  mimeType: string;
  sha256Hex: string;
  status: 'scanned' | 'quarantined' | 'completed';
}

// 5. CONVERSATIONS & COMMUNICATIONS
export interface Conversation extends DBRecord {
  organizationId: string;
  agentId?: string;
  clientName: string;
  status: 'active' | 'completed' | 'handoff';
  topic: string;
}

export interface Message extends DBRecord {
  conversationId: string;
  sender: 'user' | 'agent' | 'human';
  text: string;
}

// 6. CRM, TASKS & CALENDAR EVENTS
export interface Lead extends DBRecord {
  organizationId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  budget: string;
  businessGoal: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
}

export interface Task extends DBRecord {
  organizationId: string;
  assignedUserId?: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'completed';
}

export interface CalendarEvent extends DBRecord {
  organizationId: string;
  leadName: string;
  email: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'canceled';
}

// 7. PAYMENTS, SUBSCRIPTIONS & ANALYTICS
export interface Subscription extends DBRecord {
  organizationId: string;
  planName: 'Standard' | 'Premium' | 'Enterprise';
  status: 'active' | 'past_due' | 'canceled';
  amount: number;
  currentPeriodEnd: string;
}

export interface PaymentInvoice extends DBRecord {
  organizationId: string;
  subscriptionId?: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  cardBrand: string;
  last4: string;
}

export interface UsageTracking extends DBRecord {
  organizationId: string;
  creditsConsumed: number;
  creditsRemaining: number;
}

export interface AIUsageLog extends DBRecord {
  organizationId: string;
  agentId: string;
  promptTokens: number;
  completionTokens: number;
}

// 8. MONITORING, LOGS & SETTINGS
export interface AuditLog extends DBRecord {
  organizationId?: string;
  userId?: string;
  action: string;
  details?: string;
}

export interface SecurityLog extends DBRecord {
  email: string;
  action: string;
  ipAddress: string;
  userAgent: string;
}

export interface RefreshToken extends DBRecord {
  userId: string;
  token: string;
  expiresAt: string;
}

export interface SystemSetting extends DBRecord {
  organizationId: string;
  aiName: string;
  aiTone: 'professional' | 'casual' | 'assertive';
  multilingualEnabled: boolean;
  webhookUrl: string;
}
