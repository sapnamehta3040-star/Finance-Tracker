import { useFinanceStore } from '../store/FinanceStore';
import { netWorthTotal } from '../types/finance';
import { Card, StatCard, formatCurrency } from '../components/ui';
import { TRAILING_365_DAY_DELTA } from '../data/seed';
import { computeFireBenchmarks, yearsToFireNumber } from '../lib/fire';
import { Link } from 'react-router-dom';

export default function Overview() {
  const { netWorthSnapshots, fireProfile, transactions } = useFinanceStore();
  const latest = netWorthSnapshots[netWorthSnapshots.length - 1];
  const netWorth = netWorthTotal(latest);
  const totalAssets = latest.cash + latest.investments + latest.otherAssets;
  const totalLiabilities = latest.creditCards + latest.loans + latest.mortgage + latest.otherLiabilities;

  const yearsUntilTarget = Math.max(fireProfile.targetAgeMin - fireProfile.currentAge, 1);
  const benchmarks = computeFireBenchmarks({
    profile: fireProfile,
    targetAnnualExpenses: fireProfile.currentAnnualExpenseEstimate,
    currentNetWorth: netWorth,
    yearsUntilTarget,
    partTimeIncomeForBarista: 0,
  });
  const regular = benchmarks.find((b) => b.key === 'regular')!;
  const progressPct = Math.min((netWorth / regular.fireNumber) * 100, 100);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          Overview
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          As of {latest.date}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Net Worth" value={formatCurrency(netWorth)} />
        <StatCard label="Total Assets" value={formatCurrency(totalAssets)} tone="positive" />
        <StatCard label="Total Liabilities" value={formatCurrency(totalLiabilities)} tone="negative" />
      </div>

      <Card>
        <h2 className="font-semibold mb-3" style={{ color: 'var(--text)' }}>
          Last 12 months (MPower snapshot deltas)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Cash</div>
            <div className="font-medium" style={{ color: 'var(--positive)' }}>
              +{formatCurrency(TRAILING_365_DAY_DELTA.cash)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Investments</div>
            <div className="font-medium" style={{ color: 'var(--positive)' }}>
              +{formatCurrency(TRAILING_365_DAY_DELTA.investments)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Credit Card Balances</div>
            <div className="font-medium" style={{ color: 'var(--negative)' }}>
              +{formatCurrency(TRAILING_365_DAY_DELTA.creditCards)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Net Worth</div>
            <div className="font-medium" style={{ color: 'var(--positive)' }}>
              +{formatCurrency(TRAILING_365_DAY_DELTA.netWorth)}
            </div>
          </div>
        </div>
        <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
          This mixes market appreciation with actual contributions — see the FIRE page for a true
          savings-rate breakdown once you enter your real annual expenses.
        </p>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold" style={{ color: 'var(--text)' }}>
            Regular FIRE progress
          </h2>
          <Link to="/fire" className="text-sm" style={{ color: 'var(--accent)' }}>
            View full FIRE breakdown &rarr;
          </Link>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden mb-2" style={{ background: 'var(--surface-2)' }}>
          <div className="h-full rounded-full" style={{ width: `${progressPct}%`, background: 'var(--accent)' }} />
        </div>
        <div className="flex justify-between text-sm" style={{ color: 'var(--text-muted)' }}>
          <span>{formatCurrency(netWorth)} saved</span>
          <span>{formatCurrency(regular.fireNumber)} target ({progressPct.toFixed(1)}%)</span>
        </div>
      </Card>

      {transactions.length === 0 && (
        <Card>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            No transactions imported yet.{' '}
            <Link to="/import" className="underline" style={{ color: 'var(--accent)' }}>
              Import your MPower CSV export
            </Link>{' '}
            to unlock spend/income category breakdowns and the monthly waterfall.
          </p>
        </Card>
      )}

      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Fastest path: {formatCurrency(regular.fireNumber)} target, projecting{' '}
        {(() => {
          const years = yearsToFireNumber(netWorth, 0, fireProfile.expectedRealReturn, regular.fireNumber);
          return years === null ? 'more than 60 years at 0 additional savings' : `${years} years at 0 additional savings (market growth only)`;
        })()}
        . Add your real savings rate on the FIRE page for an accurate timeline.
      </p>
    </div>
  );
}
