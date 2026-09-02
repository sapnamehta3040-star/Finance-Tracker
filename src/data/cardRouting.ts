import type { SpendCategory } from '../types/finance';

export interface CardRoutingRule {
  cardId: string;
  cardName: string;
  earnRate: string;
  reasoning: string;
}

// Your spend-routing strategy: which card to use per category. Updated 2026-09-01 —
// down to Bilt + CSR after cancelling United Explorer and Costco. Uber and shopping are
// still weak (1x on CSR) — a flat-rate no-fee card (e.g. Wells Fargo Active Cash, 2%
// everywhere) was suggested to fill that gap; update this file once you actually get one.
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
    reasoning: 'Route Lyft rides here — 5x through Sep 2027 plus the monthly credit. Uber rides earn only 1x — this is your weakest category right now; a flat-rate 2% card would fix it.',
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
    reasoning: 'Book flights direct with the airline for 4x (plus separately credit airline miles); use the Chase Travel portal for hotels/cars (including Airbnb-alternative bookings) for 8x. No United Explorer anymore, so all flights route here regardless of airline.',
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
    reasoning: 'No bonus category available on CSR — a flat-rate 2% card would also lift this from 1x, same as Uber and shopping.',
  },
  shopping: {
    cardId: 'sapphire_reserve',
    cardName: 'Chase Sapphire Reserve',
    earnRate: '1x pts',
    reasoning: 'Default catch-all — another weak category, same fix as Uber (flat-rate 2% card).',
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
