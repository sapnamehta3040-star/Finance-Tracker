import type { SpendCategory } from '../types/finance';

export interface CardRoutingRule {
  cardId: string;
  cardName: string;
  earnRate: string;
  reasoning: string;
}

// Your spend-routing strategy: which card to use per category, per the 2026-07-17 analysis.
export const CARD_ROUTING: Partial<Record<SpendCategory, CardRoutingRule>> = {
  housing: {
    cardId: 'bilt',
    cardName: 'Bilt Mastercard',
    earnRate: '1x pts',
    reasoning: 'Only card in your wallet that earns points on rent at all, with no transaction fee.',
  },
  rideshare_gas: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '5x pts on Lyft + $10/mo credit',
    reasoning: 'Route Lyft rides here — 5x through Sep 2027 plus the monthly credit. Uber rides earn only 1x (no better option in your wallet since you passed on US Bank Cash+).',
  },
  dining_out: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '3x pts',
    reasoning: 'Restaurants and takeout, worldwide.',
  },
  doordash: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '3x pts + free DashPass',
    reasoning: 'Counts as dining; DashPass membership included.',
  },
  grocery: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '3x pts',
    reasoning: 'In-store and delivery grocery (not big-box like Target/Walmart).',
  },
  travel: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '4x direct / 8x via Chase Travel portal',
    reasoning: 'Book non-United flights direct with the airline for 4x (plus separately credit airline miles); use the Chase Travel portal for hotels/cars for 8x. United-operated flights go on your United Explorer instead for the free bag + status credit.',
  },
  events: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts + $300/yr StubHub credit',
    reasoning: 'The StubHub/Viagogo credit offsets ticket costs directly — use it before paying out of pocket.',
  },
  gym: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'No bonus category available for this — default to your catch-all card.',
  },
  healthcare: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'No bonus category available without adding a fee-free card like US Bank Cash+ (5%) — you\'ve opted not to add one, so this stays a low-value catch-all spend.',
  },
  shopping: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'Default catch-all.',
  },
  utilities: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'Default catch-all.',
  },
  other_expense: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'Default catch-all — also gets purchase protection benefits.',
  },
};
