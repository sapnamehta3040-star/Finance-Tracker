import { useMemo, useState } from 'react';
import { useFinanceStore } from '../store/FinanceStore';
import { categoryTotals, yearWaterfall } from '../lib/aggregate';
import { SPEND_CATEGORY_LABELS, type SpendCategory } from '../types/finance';
import { Card, formatCurrency } from '../components/ui';
import CategoryPieChart from '../components/CategoryPieChart';
import WaterfallChart from '../components/WaterfallChart';
import { CARD_ROUTING } from '../data/cardRouting';

export default function Spending() {
  const { transactions } = useFinanceStore();
  const years = useMemo(() => {
    const set = new Set(transactions.map((t) => t.date.slice(0, 4)));
    set.add(String(new Date().getFullYear()));
    return Array.from(set).sort().reverse();
  }, [transactions]);
  const [year, setYear] = useState(years[0]);

  const totals = categoryTotals(transactions, 'expense');
  const pieData = Object.entries(totals)
    .map(([cat, value]) => ({
      category: cat as SpendCategory,
      name: SPEND_CATEGORY_LABELS[cat as SpendCategory] ?? cat,
      value,
    }))
    .sort((a, b) => b.value - a.value);
  const totalSpend = pieData.reduce((s, d) => s + d.value, 0);
  const waterfallData = yearWaterfall(
    transactions.filter((t) => t.type === 'expense'),
    year,
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          Spending
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Breakdown by category across all imported transactions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold mb-2" style={{ color: 'var(--text)' }}>
            By category {totalSpend > 0 && `(${formatCurrency(totalSpend)} total)`}
          </h2>
          <CategoryPieChart data={pieData} />
        </Card>

        <Card>
          <h2 className="font-semibold mb-2" style={{ color: 'var(--text)' }}>
            Category totals
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {pieData.map((d) => (
                <tr key={d.name} className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <td className="py-2" style={{ color: 'var(--text)' }}>
                    {d.name}
                  </td>
                  <td className="py-2 text-right font-medium" style={{ color: 'var(--text)' }}>
                    {formatCurrency(d.value)}
                  </td>
                  <td className="py-2 text-right w-16" style={{ color: 'var(--text-muted)' }}>
                    {totalSpend > 0 ? `${((d.value / totalSpend) * 100).toFixed(0)}%` : '—'}
                  </td>
                  <td className="py-2 text-right text-xs" style={{ color: 'var(--accent)' }}>
                    {CARD_ROUTING[d.category]?.cardName ?? ''}
                  </td>
                </tr>
              ))}
              {pieData.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-4 text-center" style={{ color: 'var(--text-muted)' }}>
                    No expense data yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold" style={{ color: 'var(--text)' }}>
            Monthly waterfall
          </h2>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="text-sm rounded-md border px-2 py-1"
            style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
          Each bar is that month's net expense change; the running total builds to the full-year figure.
        </p>
        <WaterfallChart data={waterfallData} tone="accent" />
      </Card>
    </div>
  );
}
