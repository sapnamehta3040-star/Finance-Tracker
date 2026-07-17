import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border p-5 ${className}`}
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
    >
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  deltaLabel,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  delta?: string;
  deltaLabel?: string;
  tone?: 'positive' | 'negative' | 'neutral';
}) {
  const deltaColor =
    tone === 'positive' ? 'var(--positive)' : tone === 'negative' ? 'var(--negative)' : 'var(--text-muted)';
  return (
    <Card>
      <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
      <div className="text-2xl font-semibold mt-1" style={{ color: 'var(--text)' }}>
        {value}
      </div>
      {delta && (
        <div className="text-sm mt-1" style={{ color: deltaColor }}>
          {delta} {deltaLabel}
        </div>
      )}
    </Card>
  );
}

export function formatCurrency(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function formatPercent(n: number): string {
  return `${(n * 100).toFixed(1)}%`;
}

export function PlaceholderBadge() {
  return (
    <span
      className="text-xs font-medium px-2 py-0.5 rounded-full"
      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
    >
      placeholder — replace with real data
    </span>
  );
}
