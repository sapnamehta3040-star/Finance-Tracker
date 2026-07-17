import type { FireProfile } from '../types/finance';

export interface FireBenchmark {
  key: 'coast' | 'barista' | 'lean' | 'regular' | 'fat';
  label: string;
  description: string;
  annualExpenses: number;
  fireNumber: number;
}

export interface FireBenchmarkInputs {
  profile: FireProfile;
  targetAnnualExpenses: number; // "regular" FIRE baseline, editable by user
  currentNetWorth: number;
  yearsUntilTarget: number; // to target retirement age, for coast FIRE
  partTimeIncomeForBarista: number;
}

export function computeFireBenchmarks(inputs: FireBenchmarkInputs): FireBenchmark[] {
  const { profile, targetAnnualExpenses, currentNetWorth, yearsUntilTarget, partTimeIncomeForBarista } =
    inputs;
  const swr = profile.swrPrimary;

  const leanExpenses = targetAnnualExpenses * 0.65;
  const fatExpenses = targetAnnualExpenses * 1.6;
  const baristaExpenses = Math.max(targetAnnualExpenses - partTimeIncomeForBarista, 0);

  const regularFireNumber = targetAnnualExpenses / swr;
  const coastFireNumber = regularFireNumber / Math.pow(1 + profile.expectedRealReturn, yearsUntilTarget);

  void currentNetWorth;

  return [
    {
      key: 'coast',
      label: 'Coast FIRE',
      description:
        'The amount invested today that will grow (with zero further contributions) to your full FIRE number by your target age.',
      annualExpenses: targetAnnualExpenses,
      fireNumber: coastFireNumber,
    },
    {
      key: 'barista',
      label: 'Barista FIRE',
      description:
        'Portfolio needed if part-time/side income covers the rest of your expenses in early retirement.',
      annualExpenses: baristaExpenses,
      fireNumber: baristaExpenses / swr,
    },
    {
      key: 'lean',
      label: 'Lean FIRE',
      description: 'A stripped-down budget (~65% of target spend) covered fully by withdrawals.',
      annualExpenses: leanExpenses,
      fireNumber: leanExpenses / swr,
    },
    {
      key: 'regular',
      label: 'Regular FIRE',
      description: 'Your target lifestyle spend, fully covered by withdrawals at your chosen SWR.',
      annualExpenses: targetAnnualExpenses,
      fireNumber: regularFireNumber,
    },
    {
      key: 'fat',
      label: 'Fat FIRE',
      description: 'An upgraded lifestyle (~160% of target spend), fully covered by withdrawals.',
      annualExpenses: fatExpenses,
      fireNumber: fatExpenses / swr,
    },
  ];
}

/** Year-by-year simulation to find how many years until currentNetWorth + annual savings compounding hits fireNumber. */
export function yearsToFireNumber(
  currentNetWorth: number,
  annualSavings: number,
  expectedReturn: number,
  fireNumber: number,
  maxYears = 60,
): number | null {
  if (currentNetWorth >= fireNumber) return 0;
  let balance = currentNetWorth;
  for (let year = 1; year <= maxYears; year++) {
    balance = balance * (1 + expectedReturn) + annualSavings;
    if (balance >= fireNumber) return year;
  }
  return null;
}

export interface SavingsRateResult {
  grossIncome: number;
  estTaxRate: number;
  netIncome: number;
  annualExpenses: number;
  annualSavings: number;
  savingsRate: number; // fraction of net income saved
}

export function computeSavingsRate(
  grossIncome: number,
  estTaxRate: number,
  annualExpenses: number,
): SavingsRateResult {
  const netIncome = grossIncome * (1 - estTaxRate);
  const annualSavings = netIncome - annualExpenses;
  const savingsRate = netIncome > 0 ? annualSavings / netIncome : 0;
  return { grossIncome, estTaxRate, netIncome, annualExpenses, annualSavings, savingsRate };
}
