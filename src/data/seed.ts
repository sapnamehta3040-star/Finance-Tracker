import type {
  CreditCard,
  FireProfile,
  NetWorthSnapshot,
  Transaction,
} from '../types/finance';

// Seeded directly from the user's MPower net worth snapshot on 2026-07-17.
export const SEED_NET_WORTH_SNAPSHOT: NetWorthSnapshot = {
  date: '2026-07-17',
  cash: 63578.27,
  investments: 433856.43,
  otherAssets: 0,
  creditCards: 4352.0,
  loans: 0,
  mortgage: 0,
  otherLiabilities: 0,
};

// Trailing-365-day deltas as shown in MPower (mixes contributions + market appreciation —
// not a reliable savings-rate input on its own, kept here for reference/context only).
export const TRAILING_365_DAY_DELTA = {
  cash: 45725,
  investments: 187724,
  creditCards: 3126,
  netWorth: 230323,
};

// $91,536 = $7,628/mo average spend (ex. tuition & ATM) from your 16-month transaction
// analysis (Jan 2025–Apr 2026, per your credit card strategy chat) annualized. Better than
// a blind guess, but it's a blended average across ~16 months, not a clean per-calendar-year
// figure, and excludes tuition/ATM withdrawals — still flagged as a placeholder until you
// import the actual transactions.csv here for a verified, year-by-year number.
export const SEED_FIRE_PROFILE: FireProfile = {
  currentAge: 25,
  targetAgeMin: 35,
  targetAgeMax: 40,
  swrPrimary: 0.04,
  currentAnnualExpenseEstimate: 91536,
  expenseEstimateIsPlaceholder: true,
  expectedRealReturn: 0.07,
  includeIlliquidInFireNumber: true,
};

// Final wallet per your credit card strategy analysis (2026-07-17): CSR as primary,
// Bilt for rent, United Explorer downgraded from Club Infinite. Southwest and Bonvoy cut —
// confirmed by 16 months of transaction data showing near-zero use. Costco kept per your
// call (low priority, $0 fee, use only for actual Costco warehouse purchases).
// Verify exact credit amounts/terms yourself periodically — card terms change.
export const SEED_CREDIT_CARDS: CreditCard[] = [
  {
    id: 'sapphire_reserve',
    name: 'Chase Sapphire Reserve',
    annualFee: 795,
    benefits: [
      { id: 'csr_travel_credit', name: '$300 travel credit (auto-applies to Lyft, flights, hotels, parking)', value: 300, frequency: 'annual' },
      { id: 'csr_stubhub_credit', name: 'StubHub/Viagogo credit ($150 Jan–Jun + $150 Jul–Dec)', value: 300, frequency: 'annual' },
      { id: 'csr_lyft_credit', name: 'Lyft in-app credit ($10/mo through Sep 2027)', value: 120, frequency: 'monthly' },
      { id: 'csr_dashpass', name: 'Complimentary DashPass + DoorDash promo credits', value: 120, frequency: 'annual' },
      { id: 'csr_dining_credit', name: 'Exclusive Tables dining credit ($150 per half-year, OpenTable)', value: 300, frequency: 'annual' },
      { id: 'csr_hotel_credit', name: 'The Edit hotel credit ($250/booking, 2-night min)', value: 500, frequency: 'annual' },
      { id: 'csr_apple_subs', name: 'Complimentary Apple TV+ & Apple Music (through Jun 2027)', value: 288, frequency: 'annual' },
      { id: 'csr_ge_tsa', name: 'Global Entry / TSA PreCheck credit', value: 120, frequency: 'every_4_years' },
      { id: 'csr_lounge', name: 'Priority Pass + Chase Sapphire Lounge access', value: 0, frequency: 'per_use', notes: 'Chase lounges on your routes: SAN, LGA, BOS, LAX (2026).' },
    ],
  },
  {
    id: 'united_explorer',
    name: 'United Explorer',
    annualFee: 95,
    benefits: [
      { id: 'ue_checked_bag', name: 'Free first checked bag (you + 1 companion)', value: 0, frequency: 'per_use', notes: 'Worth ~$35/flight each way.' },
      { id: 'ue_club_passes', name: 'United Club one-time passes (2/yr)', value: 0, frequency: 'annual' },
      { id: 'ue_pqp', name: 'PQP credit toward Premier Silver status', value: 0, frequency: 'annual' },
      { id: 'ue_global_entry', name: 'Global Entry / TSA PreCheck credit', value: 120, frequency: 'every_4_years' },
    ],
  },
  {
    id: 'bilt',
    name: 'Bilt Mastercard',
    annualFee: 0,
    benefits: [
      { id: 'bilt_no_rent_fee', name: 'Rent payment with no transaction fee (1x/month)', value: 0, frequency: 'monthly', notes: 'Only card in your wallet that earns points on rent at all.' },
      { id: 'bilt_rent_day', name: 'Bilt Rent Day bonus points (1st of month)', value: 0, frequency: 'monthly' },
      { id: 'bilt_transfer', name: 'Points transfer 1:1 into the same ecosystem as CSR (United, Hyatt, AA)', value: 0, frequency: 'per_use' },
    ],
  },
  {
    id: 'costco_anywhere_visa',
    name: 'Costco Anywhere Visa (Citi)',
    annualFee: 0,
    benefits: [
      { id: 'costco_gas', name: '4% cash back on gas', value: 0, frequency: 'monthly', notes: 'Low priority — you have no car.' },
      { id: 'costco_restaurant_travel', name: '3% back on restaurants & travel', value: 0, frequency: 'monthly', notes: 'CSR out-earns this everywhere except at Costco itself.' },
      { id: 'costco_warehouse', name: '2% back at Costco/costco.com', value: 0, frequency: 'monthly' },
      { id: 'costco_annual_certificate', name: 'Annual reward certificate (redeemable at Costco)', value: 0, frequency: 'annual' },
    ],
  },
];

export const SEED_TRANSACTIONS: Transaction[] = [];
