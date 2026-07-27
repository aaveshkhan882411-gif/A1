import { DBRecord, Organization, User, AIAgent, Conversation, Lead, CalendarEvent, PaymentInvoice, AuditLog, SecurityLog, RefreshToken, SystemSetting } from './schema';

export class LocalRepository<T extends DBRecord> {
  protected storageKey: string;

  constructor(storageKey: string) {
    this.storageKey = `gai_db_${storageKey}`;
  }

  protected getAllRaw(): T[] {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  protected saveAllRaw(records: T[]) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(records));
    } catch (e) {
      console.error(`LocalRepository failed to save key: ${this.storageKey}`, e);
    }
  }

  // MULTI-TENANT FILTERED SELECT
  public findMany(tenantId: string, filter?: (record: T) => boolean): T[] {
    const raw = this.getAllRaw();
    return raw.filter((r) => {
      // Filter deleted records
      if (r.isDeleted) return false;

      // Enforce Multi-tenant isolation boundary
      const matchesTenant = !(r as any).organizationId || (r as any).organizationId === tenantId;
      if (!matchesTenant) return false;

      return filter ? filter(r) : true;
    });
  }

  public findById(tenantId: string, id: string): T | null {
    const records = this.findMany(tenantId, (r) => r.id === id);
    return records[0] || null;
  }

  public insert(record: Omit<T, 'id' | 'createdAt' | 'updatedAt' | 'isDeleted' | 'version' | 'createdBy' | 'updatedBy'> & { createdBy: string; organizationId?: string }): T {
    const list = this.getAllRaw();
    const newRecord = {
      ...record,
      id: `id-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      updatedBy: record.createdBy,
      isDeleted: false,
      version: 1,
    } as unknown as T;

    list.push(newRecord);
    this.saveAllRaw(list);
    return newRecord;
  }

  public update(tenantId: string, id: string, fields: Partial<T>, updatedBy: string): T | null {
    const list = this.getAllRaw();
    const idx = list.findIndex((r) => r.id === id && !r.isDeleted && (!(r as any).organizationId || (r as any).organizationId === tenantId));
    if (idx === -1) return null;

    const updated = {
      ...list[idx],
      ...fields,
      updatedAt: new Date().toISOString(),
      updatedBy,
      version: list[idx].version + 1,
    };

    list[idx] = updated;
    this.saveAllRaw(list);
    return updated;
  }

  public delete(tenantId: string, id: string, deletedBy: string): boolean {
    const list = this.getAllRaw();
    const idx = list.findIndex((r) => r.id === id && !r.isDeleted && (!(r as any).organizationId || (r as any).organizationId === tenantId));
    if (idx === -1) return false;

    list[idx].isDeleted = true;
    list[idx].updatedAt = new Date().toISOString();
    list[idx].updatedBy = deletedBy;
    list[idx].version += 1;

    this.saveAllRaw(list);
    return true;
  }
}

// 1. ORGANIZATIONS REPOSITORY
export class OrganizationRepository extends LocalRepository<Organization> {
  constructor() { super('organizations'); }
  public findBySlug(slug: string): Organization | null {
    const all = this.getAllRaw().filter((o) => !o.isDeleted);
    return all.find((o) => o.slug === slug) || null;
  }
}

// 2. USERS REPOSITORY
export class UserRepository extends LocalRepository<User> {
  constructor() { super('users'); }
  public findByEmail(email: string): User | null {
    const all = this.getAllRaw().filter((u) => !u.isDeleted);
    return all.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }
}

// 3. AI AGENTS REPOSITORY
export class AIAgentRepository extends LocalRepository<AIAgent> {
  constructor() { super('ai_agents'); }
}

// 4. CONVERSATIONS REPOSITORY
export class ConversationRepository extends LocalRepository<Conversation> {
  constructor() { super('conversations'); }
}

// 5. LEADS REPOSITORY
export class LeadsRepository extends LocalRepository<Lead> {
  constructor() { super('leads_crm'); }
}

// 6. CALENDAR EVENT REPOSITORY
export class CalendarEventRepository extends LocalRepository<CalendarEvent> {
  constructor() { super('calendar_events'); }
}

// 7. PAYMENT INVOICES REPOSITORY
export class PaymentInvoiceRepository extends LocalRepository<PaymentInvoice> {
  constructor() { super('invoices'); }
}

// 8. SECURITY & AUDIT LOGS REPOSITORIES
export class AuditLogRepository extends LocalRepository<AuditLog> {
  constructor() { super('audit_logs'); }
}

export class SecurityLogRepository extends LocalRepository<SecurityLog> {
  constructor() { super('security_logs'); }
  public logEvent(email: string, action: string, ip: string, ua: string): SecurityLog {
    const list = this.getAllRaw();
    const newRecord: SecurityLog = {
      id: `sec-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      email,
      action,
      ipAddress: ip,
      userAgent: ua,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
      updatedBy: 'system',
      isDeleted: false,
      version: 1,
    };
    list.push(newRecord);
    this.saveAllRaw(list);
    return newRecord;
  }
}

export class RefreshTokenRepository extends LocalRepository<RefreshToken> {
  constructor() { super('refresh_tokens'); }
}

export class SystemSettingRepository extends LocalRepository<SystemSetting> {
  constructor() { super('system_settings'); }
}
