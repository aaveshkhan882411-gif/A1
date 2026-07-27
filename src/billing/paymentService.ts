import { PaymentInvoice } from '../lib/api';

export class PaymentService {
  static validateCreditCard(number: string, expiry: string, cvc: string): boolean {
    const cleanNum = number.replace(/\s/g, '');
    if (cleanNum.length < 15 || cleanNum.length > 16) return false;
    if (expiry.length !== 4) return false;
    if (cvc.length < 3 || cvc.length > 4) return false;
    return true;
  }

  static createMockInvoice(planName: string, amount: number, cardBrand: string, last4: string, index: number): PaymentInvoice {
    return {
      id: `INV-2025-${String(index).padStart(3, '0')}`,
      plan: `${planName} Node Subscription`,
      amount,
      status: 'paid',
      date: new Date().toISOString(),
      cardBrand,
      last4,
    };
  }
}
