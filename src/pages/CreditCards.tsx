import { useState } from 'react';
import { useFinanceStore } from '../store/FinanceStore';
import { Card, formatCurrency } from '../components/ui';
import { currentPeriodKey, periodLabel } from '../lib/period';
import { SPEND_CATEGORY_LABELS, type CreditCard, type SpendCategory } from '../types/finance';
import { CARD_ROUTING } from '../data/cardRouting';

export default function CreditCards() {
  const { creditCards, benefitUsages, recordBenefitUsage, updateCreditCards } = useFinanceStore();
  const [newCardName, setNewCardName] = useState('');
  const [newCardFee, setNewCardFee] = useState(0);

  function removeCard(cardId: string) {
    updateCreditCards(creditCards.filter((c) => c.id !== cardId));
  }

  function addCard() {
    if (!newCardName.trim()) return;
    const id = newCardName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
    updateCreditCards([...creditCards, { id, name: newCardName.trim(), annualFee: newCardFee, benefits: [] }]);
    setNewCardName('');
    setNewCardFee(0);
  }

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
              <div className="flex items-center gap-2">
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
                <button
                  onClick={() => removeCard(card.id)}
                  className="text-xs px-2 py-1 rounded-md"
                  style={{ color: 'var(--negative)', background: 'var(--surface-2)' }}
                  title="Cancelled this card? Remove it from tracking."
                >
                  Remove
                </button>
              </div>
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
        <h2 className="font-semibold mb-2" style={{ color: 'var(--text)' }}>
          Add a card
        </h2>
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          Got a new card? Add it here, then tell Claude in chat what its benefits are so the
          capture tracker and spend-routing table can be filled in.
        </p>
        <div className="flex items-end gap-3">
          <label className="text-sm flex-1">
            <div style={{ color: 'var(--text-muted)' }}>Card name</div>
            <input
              type="text"
              value={newCardName}
              onChange={(e) => setNewCardName(e.target.value)}
              placeholder="e.g. Wells Fargo Active Cash"
              className="mt-1 rounded-md border px-3 py-1.5 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
          <label className="text-sm w-32">
            <div style={{ color: 'var(--text-muted)' }}>Annual fee</div>
            <input
              type="number"
              value={newCardFee}
              onChange={(e) => setNewCardFee(Number(e.target.value))}
              className="mt-1 rounded-md border px-3 py-1.5 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
          <button
            onClick={addCard}
            disabled={!newCardName.trim()}
            className="rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
            style={{ background: 'var(--accent)' }}
          >
            Add card
          </button>
        </div>
      </Card>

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
