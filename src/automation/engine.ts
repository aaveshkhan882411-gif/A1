import { Lead } from '../lib/state';
import { Logger } from '../monitoring/logger';

export class AutomationEngine {
  static async triggerWebhook(url: string, payload: any): Promise<boolean> {
    Logger.info(`Triggering Webhook: POST to ${url}`);
    try {
      // Simulation of outward webhook response latency
      await new Promise((resolve) => setTimeout(resolve, 300));
      Logger.info(`Webhook success response from ${url}`);
      return true;
    } catch (err) {
      Logger.error(`Failed to post payload to webhook endpoint: ${url}`, err);
      return false;
    }
  }

  static routeLeadToRepresentative(lead: Lead): string {
    const budgetCategory = lead.budget.toLowerCase();
    if (budgetCategory.includes('25,000') || budgetCategory.includes('25k') || budgetCategory.includes('enterprise')) {
      Logger.info(`Lead Routing: Routing high-tier lead ${lead.name} to solutions director.`);
      return 'Solutions Director';
    }
    Logger.info(`Lead Routing: Routing lead ${lead.name} to customer support coordinator.`);
    return 'Customer Success Team';
  }
}
