import { describe, it, expect } from 'vitest';
import { AiEngine } from '../ai/aiEngine';
import { CrmService } from '../crm/crmService';
import { PaymentService } from '../billing/paymentService';
import { RBAC } from '../auth/rbac';

describe('GrowthAI Cognitive Core Services Test Suite', () => {
  describe('AiEngine Unit Tests', () => {
    it('should identify budget and scale as high-budget qualifying factors', async () => {
      const res = await AiEngine.askCognitiveAi('We have a target budget of $25,000 for this system', 'professional');
      expect(res.qualifies).toBe(true);
      expect(res.response).toContain('architectural customization');
    });

    it('should trigger booking schedule flow correctly', async () => {
      const res = await AiEngine.askCognitiveAi('Can I book a consultation call?', 'professional');
      expect(res.booked).toBe(true);
      expect(res.response).toContain('CalendarEngine');
    });

    it('should adjust responses based on Casual tone parameter', async () => {
      const res = await AiEngine.askCognitiveAi('What is the price?', 'casual');
      expect(res.response).toContain('pricing simple');
    });

    it('should adjust responses based on Assertive tone parameter', async () => {
      const res = await AiEngine.askCognitiveAi('How much does it cost?', 'assertive');
      expect(res.response).toContain('Every minute of unhandled traffic');
    });
  });

  describe('CrmService Unit Tests', () => {
    it('should qualify budget tiers properly', () => {
      expect(CrmService.qualifyBudget('$25k')).toBe('high');
      expect(CrmService.qualifyBudget('$25,000+')).toBe('high');
      expect(CrmService.qualifyBudget('$2,500/month')).toBe('medium');
      expect(CrmService.qualifyBudget('Standard')).toBe('standard');
    });

    it('should map headers color correctly', () => {
      expect(CrmService.getColumnHeaderColor('new')).toBe('bg-blue-400');
      expect(CrmService.getColumnHeaderColor('converted')).toBe('bg-emerald-400');
    });
  });

  describe('PaymentService Unit Tests', () => {
    it('should validate credit card numbers and security criteria correctly', () => {
      expect(PaymentService.validateCreditCard('4242 4242 4242 4242', '1226', '123')).toBe(true);
      expect(PaymentService.validateCreditCard('123', '12', '1')).toBe(false);
    });

    it('should construct PaymentInvoices matching the custom schema', () => {
      const invoice = PaymentService.createMockInvoice('Standard', 1500, 'visa', '4242', 3);
      expect(invoice.id).toBe('INV-2025-003');
      expect(invoice.amount).toBe(1500);
      expect(invoice.last4).toBe('4242');
    });
  });

  describe('RBAC Role-Based Permissions Unit Tests', () => {
    it('should allow admin role access to all parameters', () => {
      expect(RBAC.hasPermission('admin', 'view_audit_logs')).toBe(true);
      expect(RBAC.hasPermission('admin', 'intercept_chats')).toBe(true);
      expect(RBAC.hasPermission('admin', 'configure_bot')).toBe(true);
    });

    it('should restrict client roles to customer-facing spaces only', () => {
      expect(RBAC.hasPermission('client', 'view_dashboard')).toBe(true);
      expect(RBAC.hasPermission('client', 'intercept_chats')).toBe(false);
      expect(RBAC.hasPermission('client', 'view_audit_logs')).toBe(false);
    });
  });
});
