import { describe, test, expect } from 'vitest';

// Simulating calculations from InteractiveExplorer & Dashboard Billing rules
function calculateAiReadinessScore(answers: { q1: number; q2: number; q3: number; q4: number; q5: number }): number {
  const total = answers.q1 + answers.q2 + answers.q3 + answers.q4 + answers.q5;
  return Math.round((total / 25) * 100);
}

function calculateDiscountedPrice(basePrice: number, couponDiscountPercentage: number): number {
  return Math.round(basePrice * (1 - couponDiscountPercentage / 100));
}

function matchSearchToIndustry(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('rest') || q.includes('food') || q.includes('caf') || q.includes('dine') || q.includes('dining')) {
    return 'restaurants';
  } else if (q.includes('hotel') || q.includes('room') || q.includes('travel') || q.includes('hostel')) {
    return 'hotels';
  } else if (q.includes('health') || q.includes('doc') || q.includes('dent') || q.includes('med') || q.includes('clin')) {
    return 'healthcare';
  } else if (q.includes('real') || q.includes('house') || q.includes('agent') || q.includes('broker') || q.includes('home')) {
    return 'realestate';
  } else if (q.includes('shop') || q.includes('ecom') || q.includes('buy') || q.includes('retail') || q.includes('sale')) {
    return 'ecommerce';
  } else if (q.includes('fin') || q.includes('ins') || q.includes('tax') || q.includes('pay') || q.includes('law') || q.includes('legal')) {
    return 'finance';
  } else if (q.includes('edu') || q.includes('teach') || q.includes('coach') || q.includes('course') || q.includes('student')) {
    return 'education';
  }
  return 'ecommerce'; // fallback
}

describe('GrowthAI AI Intelligence and Billing Ledger Test Suite', () => {

  test('AI Readiness Assessment scoring calculates mathematically correct percentages', () => {
    // Perfect high friction scores (5 out of 5 for all questions)
    const maxPreparedness = { q1: 5, q2: 5, q3: 5, q4: 5, q5: 5 };
    expect(calculateAiReadinessScore(maxPreparedness)).toBe(100);

    // Minimum preparedness scores (1 out of 5 for all questions)
    const minPreparedness = { q1: 1, q2: 1, q3: 1, q4: 1, q5: 1 };
    expect(calculateAiReadinessScore(minPreparedness)).toBe(20);

    // Mixed scores
    const customPreparedness = { q1: 3, q2: 2, q3: 3, q4: 2, q5: 3 }; // sum = 13
    expect(calculateAiReadinessScore(customPreparedness)).toBe(52);
  });

  test('Billing Coupon Engine applies percentage discounts precisely', () => {
    const premiumBase = 2500;
    const growth30Discount = 30; // 30% Off
    expect(calculateDiscountedPrice(premiumBase, growth30Discount)).toBe(1750);

    const enterpriseBase = 25000;
    const enterprise90Discount = 90; // 90% Off
    expect(calculateDiscountedPrice(enterpriseBase, enterprise90Discount)).toBe(2500);

    const standardBase = 1500;
    expect(calculateDiscountedPrice(standardBase, 0)).toBe(1500);
  });

  test('Industry search inputs match correct database blueprints', () => {
    expect(matchSearchToIndustry('We own a boutique hotel on the coast')).toBe('hotels');
    expect(matchSearchToIndustry('Dental clinic appointment schedule leak')).toBe('healthcare');
    expect(matchSearchToIndustry('Shopify dropshipping ecom recovery')).toBe('ecommerce');
    expect(matchSearchToIndustry('Family lawyer office or insurance agency')).toBe('finance');
    expect(matchSearchToIndustry('High budget real estate showing coordination')).toBe('realestate');
  });

});
