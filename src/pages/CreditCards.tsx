import { useFinanceStore } from '../store/FinanceStore';
import { Card, formatCurrency } from '../components/ui';
import { currentPeriodKey, periodLabel } from '../lib/period';
import { SPEND_CATEGORY_LABELS, type CreditCard, type SpendCategory } from '../types/finance';
import { CARD_ROUTING } from '../data/cardRouting';

export default function CreditCards() {
  const { creditCards, benefitUsages, recordBenefitUsage } = useFinanceStore();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          Credit Card Benefits
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Track how much of each card's value you're actually capturing. Update this each month —
          answer here or tell Claude in chat and it'll update this for you.
        </p>
      </div>

      {creditCards.map((card: CreditCard) => {
        const annualValueCaptured = card.benefits.reduce((sum, b) => {
          const key = currentPeriodKey(b.frequency === 'monthly' ? 'annual' : b.frequency);
          const usage = benefitUsages.find(
            (u) => u.cardId === card.id && u.benefitId === b.id && u.periodKey.startsWith(key.slice(0, 4)),
          );
          return sum + (usage?.usedAmount ?? 0);
        }, 0);
        const feeJustified = annualValueCaptured >= card.annualFee;

        return (
          <Card key={card.id}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-semibold" style={{ color: 'var(--text)' }}>
                  {card.name}
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {card.annualFee > 0 ? `${formatCurrency(card.annualFee)} annual fee` : 'No annual fee'}
                </p>
              </div>
              {card.annualFee > 0 && (
                <div
                  className="text-xs font-medium px-2 py-1 rounded-full"
                  style={{
                    background: feeJustified ? 'var(--positive)' : 'var(--surface-2)',
                    color: feeJustified ? '#fff' : 'var(--text-muted)',
                  }}
                >
                  {formatCurrency(annualValueCaptured)} captured this year
                  {feeJustified ? ' — fee justified' : ` (need ${formatCurrency(card.annualFee - annualValueCaptured)} more)`}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {card.benefits.map((benefit) => {
                const periodKey = currentPeriodKey(benefit.frequency);
                const usage = benefitUsages.find(
                  (u) => u.cardId === card.id && u.benefitId === benefit.id && u.periodKey === periodKey,
                );
                const used = (usage?.usedAmount ?? 0) > 0;
                return (
                  <div
                    key={benefit.id}
                    className="flex items-center justify-between gap-3 border-t pt-2"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <label className="flex items-center gap-2 flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={used}
                        onChange={(e) =>
                          recordBenefitUsage({
                            id: `${card.id}-${benefit.id}-${periodKey}`,
                            cardId: card.id,
                            benefitId: benefit.id,
                            periodKey,
                            usedAmount: e.target.checked ? benefit.value || 1 : 0,
                          })
                        }
                      />
                      <span className="text-sm" style={{ color: 'var(--text)' }}>
                        {benefit.name}
                      </span>
                    </label>
                    <div className="text-right shrink-0">
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {benefit.value > 0 ? formatCurrency(benefit.value) : ''} {periodLabel(benefit.frequency, periodKey)}
                      </div>
                      {benefit.notes && (
                        <div className="text-xs italic" style={{ color: 'var(--text-muted)' }}>
                          {benefit.notes}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}

      <Card>
        <h2 className="font-semibold mb-1" style={{ color: 'var(--text)' }}>
          Spend routing — every category mapped to a card
        </h2>
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          Based on your credit card strategy: route each purchase to the card that earns the most for
          that category.
        </p>
        <div className="flex flex-col gap-0">
          {(Object.entries(CARD_ROUTING) as [SpendCategory, (typeof CARD_ROUTING)[SpendCategory]][]).map(
            ([category, rule]) =>
              rule && (
                <div key={category} className="border-t py-2" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                      {SPEND_CATEGORY_LABELS[category]}
                    </span>
                    <span className="text-sm text-right" style={{ color: 'var(--accent)' }}>
                      {rule.cardName} · {rule.earnRate}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {rule.reasoning}
                  </p>
                </div>
              ),
          )}
        </div>
      </Card>

      <Card>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Benefit values above are starter estimates — card terms change, so verify against your actual
          cardholder agreement. Edit amounts directly in <code>src/data/seed.ts</code>, or tell Claude in
          chat what changed and it'll update the card definitions for you.
        </p>
      </Card>
    </div>
  );
}
