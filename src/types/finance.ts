export type SpendCategory =
  | 'rideshare_gas'
  | 'travel'
  | 'credit_card_fees'
  | 'grocery'
  | 'dining_out'
  | 'doordash'
  | 'events'
  | 'gym'
  | 'shopping'
  | 'housing'
  | 'utilities'
  | 'healthcare'
  | 'other_expense';

export const SPEND_CATEGORY_LABELS: Record<SpendCategory, string> = {
  rideshare_gas: 'Uber/Lyft/Gas',
  travel: 'Travel (flights/hotels/rental cars)',
  credit_card_fees: 'Credit Card Fees',
  grocery: 'Grocery',
  dining_out: 'Dining Out',
  doordash: 'DoorDash',
  events: 'Events (bars/clubs/concerts/classes)',
  gym: 'Gym Membership',
  shopping: 'Shopping',
  housing: 'Housing (rent/mortgage)',
  utilities: 'Utilities',
  healthcare: 'Healthcare/Pharmacy',
  other_expense: 'Other',
};

export type IncomeCategory =
  | 'salary'
  | 'bonus'
  | 'stock_comp'
  | 'investment_appreciation'
  | 'dividends_interest'
  | 'other_income';

export const INCOME_CATEGORY_LABELS: Record<IncomeCategory, string> = {
  salary: 'Salary',
  bonus: 'Bonus',
  stock_comp: 'Stock/ETF Comp',
  investment_appreciation: 'Investment Appreciation',
  dividends_interest: 'Dividends & Interest',
  other_income: 'Other Income',
};

export interface Transaction {
  id: string;
  date: string; // ISO date
  description: string;
  amount: number; // positive number
  type: 'income' | 'expense';
  category: SpendCategory | IncomeCategory;
  account?: string;
  source: 'csv_import' | 'manual';
}

export interface NetWorthSnapshot {
  date: string; // ISO date
  cash: number;
  investments: number;
  otherAssets: number;
  creditCards: number; // positive = owed
  loans: number;
  mortgage: number;
  otherLiabilities: number;
}

export function netWorthTotal(s: NetWorthSnapshot): number {
  return (
    s.cash +
    s.investments +
    s.otherAssets -
    s.creditCards -
    s.loans -
    s.mortgage -
    s.otherLiabilities
  );
}

export interface FireProfile {
  currentAge: number;
  targetAgeMin: number;
  targetAgeMax: number;
  swrPrimary: number; // e.g. 0.04
  currentAnnualExpenseEstimate: number; // placeholder until real data supplied
  expenseEstimateIsPlaceholder: boolean;
  expectedRealReturn: number; // annualized nominal growth assumption, e.g. 0.07
  includeIlliquidInFireNumber: boolean;
}

export interface CreditCardBenefit {
  id: string;
  name: string;
  value: number; // approx dollar value
  frequency: 'monthly' | 'quarterly' | 'annual' | 'every_4_years' | 'per_use';
  notes?: string;
}

export interface CreditCard {
  id: string;
  name: string;
  annualFee: number;
  benefits: CreditCardBenefit[];
}

export interface BenefitUsage {
  id: string;
  cardId: string;
  benefitId: string;
  periodKey: string; // e.g. '2026-07' for monthly, '2026' for annual
  usedAmount: number;
  notes?: string;
}

export interface MonthlyCategoryTotal {
  month: string; // 'YYYY-MM'
  category: SpendCategory | IncomeCategory;
  amount: number;
}
