import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type {
  BenefitUsage,
  CreditCard,
  FireProfile,
  NetWorthSnapshot,
  Transaction,
} from '../types/finance';
import {
  SEED_CREDIT_CARDS,
  SEED_FIRE_PROFILE,
  SEED_NET_WORTH_SNAPSHOT,
  SEED_TRANSACTIONS,
} from '../data/seed';

const STORAGE_KEY = 'finance-tracker-state-v1';

interface PersistedState {
  netWorthSnapshots: NetWorthSnapshot[];
  transactions: Transaction[];
  fireProfile: FireProfile;
  creditCards: CreditCard[];
  benefitUsages: BenefitUsage[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as PersistedState;
  } catch {
    // fall through to seed
  }
  return {
    netWorthSnapshots: [SEED_NET_WORTH_SNAPSHOT],
    transactions: SEED_TRANSACTIONS,
    fireProfile: SEED_FIRE_PROFILE,
    creditCards: SEED_CREDIT_CARDS,
    benefitUsages: [],
  };
}

interface FinanceStoreValue extends PersistedState {
  addTransactions: (txs: Transaction[]) => void;
  removeTransaction: (id: string) => void;
  addNetWorthSnapshot: (snap: NetWorthSnapshot) => void;
  updateFireProfile: (patch: Partial<FireProfile>) => void;
  updateCreditCards: (cards: CreditCard[]) => void;
  recordBenefitUsage: (usage: BenefitUsage) => void;
  exportState: () => string;
  importState: (json: string) => void;
  resetToSeed: () => void;
}

const FinanceStoreContext = createContext<FinanceStoreValue | null>(null);

export function FinanceStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<FinanceStoreValue>(
    () => ({
      ...state,
      addTransactions: (txs) =>
        setState((s) => ({ ...s, transactions: [...s.transactions, ...txs] })),
      removeTransaction: (id) =>
        setState((s) => ({ ...s, transactions: s.transactions.filter((t) => t.id !== id) })),
      addNetWorthSnapshot: (snap) =>
        setState((s) => ({
          ...s,
          netWorthSnapshots: [...s.netWorthSnapshots.filter((n) => n.date !== snap.date), snap].sort(
            (a, b) => a.date.localeCompare(b.date),
          ),
        })),
      updateFireProfile: (patch) =>
        setState((s) => ({ ...s, fireProfile: { ...s.fireProfile, ...patch } })),
      updateCreditCards: (cards) => setState((s) => ({ ...s, creditCards: cards })),
      recordBenefitUsage: (usage) =>
        setState((s) => ({
          ...s,
          benefitUsages: [
            ...s.benefitUsages.filter(
              (u) => !(u.cardId === usage.cardId && u.benefitId === usage.benefitId && u.periodKey === usage.periodKey),
            ),
            usage,
          ],
        })),
      exportState: () => JSON.stringify(state, null, 2),
      importState: (json) => setState(JSON.parse(json) as PersistedState),
      resetToSeed: () =>
        setState({
          netWorthSnapshots: [SEED_NET_WORTH_SNAPSHOT],
          transactions: SEED_TRANSACTIONS,
          fireProfile: SEED_FIRE_PROFILE,
          creditCards: SEED_CREDIT_CARDS,
          benefitUsages: [],
        }),
    }),
    [state],
  );

  return <FinanceStoreContext.Provider value={value}>{children}</FinanceStoreContext.Provider>;
}

export function useFinanceStore(): FinanceStoreValue {
  const ctx = useContext(FinanceStoreContext);
  if (!ctx) throw new Error('useFinanceStore must be used within FinanceStoreProvider');
  return ctx;
}
