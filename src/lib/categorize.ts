import type { IncomeCategory, SpendCategory } from '../types/finance';

const EXPENSE_KEYWORD_RULES: Array<{ category: SpendCategory; keywords: string[] }> = [
  { category: 'doordash', keywords: ['doordash', 'uber eats', 'grubhub', 'postmates'] },
  {
    category: 'healthcare',
    keywords: [
      'cvs', 'walgreens', 'pharmacy', 'scripps', 'gifthealth', 'lillydirect', 'mounjaro', 'zepbound',
      'copay', 'doctor', 'physician', 'clinic', 'medical', 'urgent care', 'labcorp', 'quest diagnostics',
    ],
  },
  { category: 'rideshare_gas', keywords: ['uber', 'lyft', 'shell', 'chevron', 'exxon', 'mobil', 'gas station', 'arco', '76 '] },
  {
    category: 'travel',
    keywords: [
      'airline', 'delta', 'united air', 'southwest', 'jetblue', 'alaska air', 'american air',
      'marriott', 'hilton', 'hyatt', 'airbnb', 'vrbo', 'hotel', 'rental car', 'hertz', 'avis', 'enterprise rent', 'expedia', 'booking.com',
    ],
  },
  { category: 'credit_card_fees', keywords: ['annual fee', 'interest charge', 'late fee', 'finance charge', 'foreign transaction fee'] },
  { category: 'grocery', keywords: ['safeway', 'trader joe', 'whole foods', 'kroger', 'grocery', 'sprouts', 'ralphs', 'vons', 'costco whse', 'costco wholesale'] },
  { category: 'events', keywords: ['ticketmaster', 'eventbrite', 'stubhub', 'bar ', 'nightclub', 'lounge', 'concert', 'classpass', 'workshop'] },
  { category: 'gym', keywords: ['gym', 'fitness', 'equinox', 'planet fitness', 'crossfit', 'yoga', 'pilates'] },
  { category: 'dining_out', keywords: ['restaurant', 'starbucks', 'chipotle', 'cafe', 'coffee', 'bistro', 'grill', 'kitchen', 'pizzeria'] },
  { category: 'shopping', keywords: ['amazon', 'target', 'nordstrom', 'macys', 'sephora', 'best buy', 'clothing', 'apparel'] },
  { category: 'housing', keywords: ['rent payment', 'mortgage', 'property management'] },
  { category: 'utilities', keywords: ['electric', 'pg&e', 'comcast', 'xfinity', 'water bill', 'internet', 'verizon', 'at&t', 'gas bill'] },
];

const INCOME_KEYWORD_RULES: Array<{ category: IncomeCategory; keywords: string[] }> = [
  { category: 'salary', keywords: ['payroll', 'direct deposit', 'salary'] },
  { category: 'bonus', keywords: ['bonus'] },
  { category: 'stock_comp', keywords: ['rsu', 'espp', 'stock plan', 'etrade', 'schwab equity'] },
  { category: 'dividends_interest', keywords: ['dividend', 'interest paid', 'interest income'] },
];

export function categorizeExpense(description: string): SpendCategory {
  const desc = description.toLowerCase();
  for (const rule of EXPENSE_KEYWORD_RULES) {
    if (rule.keywords.some((kw) => desc.includes(kw))) return rule.category;
  }
  return 'other_expense';
}

export function categorizeIncome(description: string): IncomeCategory {
  const desc = description.toLowerCase();
  for (const rule of INCOME_KEYWORD_RULES) {
    if (rule.keywords.some((kw) => desc.includes(kw))) return rule.category;
  }
  return 'other_income';
}
