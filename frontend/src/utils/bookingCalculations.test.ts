import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTicketsTotal,
  calculateConcessionsTotal,
  calculatePromoDiscount,
  computeOrderPricing,
  generateBookingReference,
  formatHoldTimer,
  calculateLoyaltyPoints
} from './bookingCalculations';
import { Seat, ConcessionItem } from '../types/cinema';

test('calculateTicketsTotal sums all selected seat prices accurately', () => {
  const seats: Seat[] = [
    { id: 'A1', row: 'A', number: 1, tier: 'vip', price: 24.50, status: 'selected' },
    { id: 'A2', row: 'A', number: 2, tier: 'vip', price: 24.50, status: 'selected' },
    { id: 'C5', row: 'C', number: 5, tier: 'standard', price: 16.00, status: 'selected' },
  ];
  assert.equal(calculateTicketsTotal(seats), 65.00);
});

test('calculateConcessionsTotal calculates item quantity totals', () => {
  const popcorn: ConcessionItem = {
    id: 'c1',
    name: 'Truffle Popcorn',
    category: 'Popcorn',
    description: 'Golden popcorn with white truffle butter',
    price: 9.50,
    calories: '420 kcal',
    dietary: 'Vegetarian'
  };
  const soda: ConcessionItem = {
    id: 'c2',
    name: 'Craft Soda',
    category: 'Beverages',
    description: 'Blood orange fizz',
    price: 5.00,
    calories: '140 kcal',
    dietary: 'Vegan'
  };

  const items = [
    { item: popcorn, quantity: 2 }, // 19.00
    { item: soda, quantity: 1 }      // 5.00
  ];
  assert.equal(calculateConcessionsTotal(items), 24.00);
});

test('calculatePromoDiscount validates and computes correct discounts', () => {
  // CINEVO20 = 20%
  const res20 = calculatePromoDiscount('CINEVO20', 50, 10);
  assert.equal(res20.valid, true);
  assert.equal(res20.discountAmount, 12.00);

  // POPCORN = $6 off concessions
  const resPopcorn = calculatePromoDiscount('POPCORN', 30, 8.50);
  assert.equal(resPopcorn.valid, true);
  assert.equal(resPopcorn.discountAmount, 6.00);

  // POPCORN without concessions should fail gracefully
  const resPopcornFail = calculatePromoDiscount('POPCORN', 30, 0);
  assert.equal(resPopcornFail.valid, false);

  // Invalid code
  const invalid = calculatePromoDiscount('BADCODE', 50, 0);
  assert.equal(invalid.valid, false);
});

test('computeOrderPricing correctly produces grand total with fees and taxes', () => {
  const seats: Seat[] = [
    { id: 'B1', row: 'B', number: 1, tier: 'premium', price: 20.00, status: 'selected' },
    { id: 'B2', row: 'B', number: 2, tier: 'premium', price: 20.00, status: 'selected' },
  ];
  const concessions = [
    {
      item: {
        id: 'c1',
        name: 'Truffle Popcorn',
        category: 'Popcorn' as const,
        description: 'Truffle butter',
        price: 10.00,
        calories: '400 kcal',
        dietary: 'Vegetarian' as const
      },
      quantity: 1
    }
  ];

  // Tickets: 40.00, Concessions: 10.00 => Subtotal 50.00
  // Convenience fee: 2 tickets * 2.50 = 5.00
  // Taxes: 5.00 * 0.18 = 0.90
  // Grand total: 40 + 10 + 5.00 + 0.90 = 55.90
  const pricing = computeOrderPricing(seats, concessions, '');
  assert.equal(pricing.ticketsTotal, 40.00);
  assert.equal(pricing.concessionsTotal, 10.00);
  assert.equal(pricing.convenienceFee, 5.00);
  assert.equal(pricing.taxes, 0.90);
  assert.equal(pricing.discount, 0);
  assert.equal(pricing.grandTotal, 55.90);
});

test('generateBookingReference adheres to CNV-XXXX-XXXX format', () => {
  const ref = generateBookingReference();
  assert.match(ref, /^CNV-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
});

test('formatHoldTimer formats remaining seconds into MM:SS correctly', () => {
  assert.equal(formatHoldTimer(480), '08:00');
  assert.equal(formatHoldTimer(75), '01:15');
  assert.equal(formatHoldTimer(9), '00:09');
  assert.equal(formatHoldTimer(0), '00:00');
  assert.equal(formatHoldTimer(-5), '00:00');
});

test('calculateLoyaltyPoints awards 10 points per currency dollar', () => {
  assert.equal(calculateLoyaltyPoints(55.90), 559);
});
