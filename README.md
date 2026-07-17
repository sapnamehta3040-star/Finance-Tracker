# Finance Tracker — FIRE Dashboard

A personal finance dashboard built to track spend/income by category, monthly cash-flow
waterfalls, progress toward FIRE (Financial Independence, Retire Early) goals, and credit
card benefit utilization — compiled from data exported out of the MPower personal finance
app.

## Running it

```bash
npm install
npm run dev
```

All data lives in your browser's `localStorage` — nothing is sent to a server. Export a
JSON backup from the Import page periodically so you don't lose history if you clear
browser data.

## Pages

- **Overview** — net worth, last-12-month deltas, FIRE progress at a glance
- **Spending** — category breakdown (rideshare/gas, travel, dining, grocery, DoorDash,
  events, gym, shopping, healthcare, etc.) plus a monthly waterfall building to the
  full-year total, and which card to route each category to
- **Income** — salary/bonus/stock comp/dividends/investment appreciation breakdown
- **FIRE Goals** — Coast/Barista/Lean/Regular/Fat FIRE benchmarks, a savings-rate
  calculator, and a projected years-to-FIRE estimate
- **Credit Cards** — monthly benefit-capture tracker (are you actually getting fee-offsetting
  value out of each card?) plus the spend-routing strategy (which card to use per category)
- **Import Data** — MPower CSV upload with auto-categorization, manual net worth snapshot
  entry, and JSON backup/restore

## Data model

See `src/types/finance.ts` for the core types, `src/data/seed.ts` for starter data (net
worth snapshot, FIRE profile, credit card definitions), and `src/lib/fire.ts` for the FIRE
math. Categorization keyword rules live in `src/lib/categorize.ts` — adjust these as your
transaction descriptions reveal new patterns.
