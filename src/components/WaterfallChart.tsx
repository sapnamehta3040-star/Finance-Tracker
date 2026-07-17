import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { WaterfallPoint } from '../lib/aggregate';
import { formatCurrency } from './ui';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function WaterfallChart({
  data,
  tone = 'signed',
}: {
  data: WaterfallPoint[];
  /** 'signed' colors bars green/red by sign (net cash flow). 'accent' uses one color throughout (pure spend or pure income series, always same sign). */
  tone?: 'signed' | 'accent';
}) {
  const hasData = data.some((d) => d.net !== 0);
  if (!hasData) {
    return (
      <div className="flex items-center justify-center h-72 text-sm" style={{ color: 'var(--text-muted)' }}>
        No transactions for this year yet — import a CSV to populate the waterfall.
      </div>
    );
  }

  let running = 0;
  const rows = data.map((point) => {
    const prev = running;
    running += point.net;
    return {
      label: MONTH_LABELS[Number(point.month.slice(5, 7)) - 1] ?? point.month,
      base: Math.min(prev, running),
      delta: Math.abs(point.net),
      net: point.net,
      cumulative: running,
      isTotal: false,
    };
  });
  rows.push({ label: 'Total', base: 0, delta: Math.abs(running), net: running, cumulative: running, isTotal: true });

  const colorFor = (row: (typeof rows)[number]) => {
    if (row.isTotal) return 'var(--accent)';
    if (tone === 'accent') return 'var(--accent)';
    return row.net >= 0 ? 'var(--positive)' : 'var(--negative)';
  };

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={rows} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="label" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 11 }} width={80} />
        <Tooltip
          formatter={(v?: number | string | readonly (number | string)[]) => [formatCurrency(Number(v)), 'Amount']}
          labelFormatter={(l) => l}
        />
        <Bar dataKey="base" stackId="wf" fill="transparent" isAnimationActive={false} legendType="none" />
        <Bar dataKey="delta" stackId="wf" radius={[4, 4, 4, 4]}>
          {rows.map((row, i) => (
            <Cell key={i} fill={colorFor(row)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
