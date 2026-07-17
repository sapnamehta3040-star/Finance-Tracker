import { useState } from 'react';
import { useFinanceStore } from '../store/FinanceStore';
import { netWorthTotal } from '../types/finance';
import { Card, PlaceholderBadge, formatCurrency, formatPercent } from '../components/ui';
import { computeFireBenchmarks, computeSavingsRate, yearsToFireNumber } from '../lib/fire';

export default function Fire() {
  const { netWorthSnapshots, fireProfile, updateFireProfile } = useFinanceStore();
  const latest = netWorthSnapshots[netWorthSnapshots.length - 1];
  const netWorth = netWorthTotal(latest);

  const [grossIncome, setGrossIncome] = useState(162000);
  const [taxRate, setTaxRate] = useState(0.28);
  const [partTimeIncome, setPartTimeIncome] = useState(0);

  const yearsUntilTarget = Math.max(fireProfile.targetAgeMin - fireProfile.currentAge, 1);
  const yearsUntilTargetMax = Math.max(fireProfile.targetAgeMax - fireProfile.currentAge, 1);

  const benchmarks = computeFireBenchmarks({
    profile: fireProfile,
    targetAnnualExpenses: fireProfile.currentAnnualExpenseEstimate,
    currentNetWorth: netWorth,
    yearsUntilTarget,
    partTimeIncomeForBarista: partTimeIncome,
  });

  const savings = computeSavingsRate(grossIncome, taxRate, fireProfile.currentAnnualExpenseEstimate);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          FIRE Goals
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Age {fireProfile.currentAge} now, targeting financial independence by {fireProfile.targetAgeMin}–
          {fireProfile.targetAgeMax}. Net worth counts toward FIRE in full, including illiquid retirement
          accounts, per your preference.
        </p>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-3">
          <h2 className="font-semibold" style={{ color: 'var(--text)' }}>
            Annual expenses (drives every benchmark below)
          </h2>
          {fireProfile.expenseEstimateIsPlaceholder && <PlaceholderBadge />}
        </div>
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          This is currently a placeholder — I don't have your real spend history yet (only today's net-worth
          snapshot). Enter your best estimate now; once you import a full year of MPower transactions this
          will switch to your actual trailing-12-month spend automatically.
        </p>
        <div className="flex items-center gap-3">
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            $
          </span>
          <input
            type="number"
            value={fireProfile.currentAnnualExpenseEstimate}
            onChange={(e) =>
              updateFireProfile({
                currentAnnualExpenseEstimate: Number(e.target.value),
                expenseEstimateIsPlaceholder: false,
              })
            }
            className="rounded-md border px-3 py-1.5 text-sm w-40"
            style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
          />
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            per year
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {benchmarks.map((b) => {
          const pct = Math.min((netWorth / b.fireNumber) * 100, 999);
          return (
            <Card key={b.key}>
              <h3 className="font-semibold" style={{ color: 'var(--text)' }}>
                {b.label}
              </h3>
              <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                {b.description}
              </p>
              <div className="text-xl font-semibold mb-1" style={{ color: 'var(--text)' }}>
                {formatCurrency(b.fireNumber)}
              </div>
              <div className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                at {formatCurrency(b.annualExpenses)}/yr, {formatPercent(fireProfile.swrPrimary)} SWR
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden mb-1" style={{ background: 'var(--surface-2)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.min(pct, 100)}%`, background: 'var(--accent)' }}
                />
              </div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {pct.toFixed(1)}% there
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <h2 className="font-semibold mb-1" style={{ color: 'var(--text)' }}>
          Savings rate calculator
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
          Your net-worth growth mixes market appreciation with real contributions, so it's not a reliable
          savings-rate signal on its own. This calculator uses your actual gross income and expense estimate
          instead — the cleanest proxy until transaction-level data is imported.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <label className="text-sm">
            <div style={{ color: 'var(--text-muted)' }}>Gross income ($/yr)</div>
            <input
              type="number"
              value={grossIncome}
              onChange={(e) => setGrossIncome(Number(e.target.value))}
              className="mt-1 rounded-md border px-3 py-1.5 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
          <label className="text-sm">
            <div style={{ color: 'var(--text-muted)' }}>Est. effective tax rate</div>
            <input
              type="number"
              step="0.01"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="mt-1 rounded-md border px-3 py-1.5 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
          <label className="text-sm">
            <div style={{ color: 'var(--text-muted)' }}>Part-time income for Barista FIRE ($/yr)</div>
            <input
              type="number"
              value={partTimeIncome}
              onChange={(e) => setPartTimeIncome(Number(e.target.value))}
              className="mt-1 rounded-md border px-3 py-1.5 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Net income</div>
            <div className="font-medium" style={{ color: 'var(--text)' }}>
              {formatCurrency(savings.netIncome)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Annual expenses</div>
            <div className="font-medium" style={{ color: 'var(--text)' }}>
              {formatCurrency(savings.annualExpenses)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Annual savings</div>
            <div className="font-medium" style={{ color: 'var(--positive)' }}>
              {formatCurrency(savings.annualSavings)}
            </div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Savings rate</div>
            <div className="font-medium" style={{ color: 'var(--accent)' }}>
              {formatPercent(savings.savingsRate)}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold mb-3" style={{ color: 'var(--text)' }}>
          Projected years to Regular FIRE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {(() => {
            const regular = benchmarks.find((b) => b.key === 'regular')!;
            const years = yearsToFireNumber(
              netWorth,
              Math.max(savings.annualSavings, 0),
              fireProfile.expectedRealReturn,
              regular.fireNumber,
            );
            return (
              <>
                <div>
                  <div style={{ color: 'var(--text-muted)' }}>At current savings rate</div>
                  <div className="font-medium" style={{ color: 'var(--text)' }}>
                    {years === null
                      ? 'Not reachable within 60 years at this rate'
                      : `${years} years (age ${fireProfile.currentAge + years})`}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)' }}>Your target window</div>
                  <div className="font-medium" style={{ color: 'var(--text)' }}>
                    Age {fireProfile.targetAgeMin}–{fireProfile.targetAgeMax} ({yearsUntilTarget}–
                    {yearsUntilTargetMax} years from now)
                  </div>
                </div>
              </>
            );
          })()}
        </div>
        <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
          Assumes {formatPercent(fireProfile.expectedRealReturn)} annual portfolio growth and constant
          savings — adjust the expense estimate and tax rate above to stress-test the timeline.
        </p>
      </Card>
    </div>
  );
}
