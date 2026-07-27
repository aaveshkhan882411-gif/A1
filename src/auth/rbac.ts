export type Permission =
  | 'view_dashboard'
  | 'manage_crm'
  | 'intercept_chats'
  | 'configure_bot'
  | 'view_audit_logs'
  | 'manage_api_keys'
  | 'manage_billing';

const ROLE_PERMISSIONS: Record<'admin' | 'client', Permission[]> = {
  admin: [
    'view_dashboard',
    'manage_crm',
    'intercept_chats',
    'configure_bot',
    'view_audit_logs',
    'manage_api_keys',
    'manage_billing',
  ],
  client: [
    'view_dashboard',
    'manage_api_keys',
    'manage_billing',
  ],
};

export class RBAC {
  static hasPermission(role: 'admin' | 'client', permission: Permission): boolean {
    return ROLE_PERMISSIONS[role]?.includes(permission) || false;
  }
}
