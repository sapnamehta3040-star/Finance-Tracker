import type { IncomeCategory, SpendCategory, Transaction } from '../types/finance';

export function categoryTotals(
  transactions: Transaction[],
  type: 'income' | 'expense',
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const t of transactions) {
    if (t.type !== type) continue;
    totals[t.category] = (totals[t.category] ?? 0) + t.amount;
  }
  return totals;
}

export function monthKey(date: string): string {
  return date.slice(0, 7); // YYYY-MM
}

export interface MonthlyNet {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export function monthlyNetSeries(transactions: Transaction[]): MonthlyNet[] {
  const byMonth = new Map<string, { income: number; expense: number }>();
  for (const t of transactions) {
    const key = monthKey(t.date);
    const entry = byMonth.get(key) ?? { income: 0, expense: 0 };
    if (t.type === 'income') entry.income += t.amount;
    else entry.expense += t.amount;
    byMonth.set(key, entry);
  }
  return Array.from(byMonth.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, v]) => ({ month, income: v.income, expense: v.expense, net: v.income - v.expense }));
}

/**
 * Waterfall series: monthly totals (from whatever transaction subset is passed in — e.g.
 * expenses only, or income only) plus a running cumulative total for the year.
 */
export interface WaterfallPoint {
  month: string;
  net: number;
  cumulative: number;
}

export function yearWaterfall(transactions: Transaction[], year: string): WaterfallPoint[] {
  const months = Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`);
  const totalsByMonth = new Map<string, number>();
  for (const t of transactions) {
    if (!t.date.startsWith(year)) continue;
    const key = monthKey(t.date);
    totalsByMonth.set(key, (totalsByMonth.get(key) ?? 0) + t.amount);
  }
  let cumulative = 0;
  return months.map((month) => {
    const net = totalsByMonth.get(month) ?? 0;
    cumulative += net;
    return { month, net, cumulative };
  });
}

export function sumBy<T>(items: T[], fn: (item: T) => number): number {
  return items.reduce((acc, item) => acc + fn(item), 0);
}

export type { SpendCategory, IncomeCategory };
