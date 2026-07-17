import type { CreditCardBenefit } from '../types/finance';

export function currentPeriodKey(frequency: CreditCardBenefit['frequency'], now = new Date()): string {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  switch (frequency) {
    case 'monthly':
      return `${year}-${String(month).padStart(2, '0')}`;
    case 'quarterly':
      return `${year}-Q${Math.ceil(month / 3)}`;
    case 'annual':
      return `${year}`;
    case 'every_4_years':
      return `${year - (year % 4)}`;
    case 'per_use':
    default:
      return `${year}`;
  }
}

export function periodLabel(frequency: CreditCardBenefit['frequency'], key: string): string {
  switch (frequency) {
    case 'monthly':
      return 'this month';
    case 'quarterly':
      return 'this quarter';
    case 'annual':
      return `in ${key}`;
    case 'every_4_years':
      return `in the ${key}–${Number(key) + 3} cycle`;
    default:
      return 'so far';
  }
}
