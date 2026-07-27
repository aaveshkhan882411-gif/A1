import { Lead } from '../lib/state';

export class CrmService {
  static qualifyBudget(budget: string): 'high' | 'medium' | 'standard' {
    const clean = budget.toLowerCase();
    if (clean.includes('25,000') || clean.includes('25k') || clean.includes('enterprise')) {
      return 'high';
    }
    if (clean.includes('2,500') || clean.includes('premium')) {
      return 'medium';
    }
    return 'standard';
  }

  static getColumnHeaderColor(status: Lead['status']): string {
    const mappings: Record<Lead['status'], string> = {
      new: 'bg-blue-400',
      contacted: 'bg-amber-400',
      qualified: 'bg-purple-400',
      converted: 'bg-emerald-400',
      lost: 'bg-gray-400',
    };
    return mappings[status] || 'bg-gray-400';
  }
}
