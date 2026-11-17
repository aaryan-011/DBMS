import { Seat, ConcessionItem } from '../types/cinema';

export const CONVENIENCE_FEE_PER_TICKET = 2.50; // In standard currency units or $
export const TAX_RATE = 0.18; // 18% GST / service tax on fee

export interface PriceSummary {
  ticketsTotal: number;
  concessionsTotal: number;
  convenienceFee: number;
  taxes: number;
  discount: number;
  grandTotal: number;
}

export function calculateTicketsTotal(seats: Seat[]): number {
  return seats.reduce((sum, seat) => sum + (seat.price || 0), 0);
}

export function calculateConcessionsTotal(
  items: { item: ConcessionItem; quantity: number }[]
): number {
  return items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
}

export function calculatePromoDiscount(
  code: string,
  ticketsTotal: number,
  concessionsTotal: number
): { valid: boolean; discountAmount: number; message: string } {
  const cleanCode = code.trim().toUpperCase();
  const rawSubtotal = ticketsTotal + concessionsTotal;

  if (!cleanCode) {
    return { valid: false, discountAmount: 0, message: '' };
  }

  if (cleanCode === 'CINEVO20') {
    const discount = Math.round((rawSubtotal * 0.20) * 100) / 100;
    return { valid: true, discountAmount: discount, message: '20% Cinevo Premiere discount applied' };
  }

  if (cleanCode === 'LUXE50') {
    if (rawSubtotal >= 30) {
      const discount = Math.min(15, Math.round((rawSubtotal * 0.30) * 100) / 100);
      return { valid: true, discountAmount: discount, message: '$15 Luxury Cinema perk applied' };
    }
    return { valid: false, discountAmount: 0, message: 'Minimum order of $30 required for LUXE50' };
  }

  if (cleanCode === 'POPCORN') {
    if (concessionsTotal > 0) {
      const discount = Math.min(concessionsTotal, 6.00);
      return { valid: true, discountAmount: discount, message: '$6 Snack concession credit applied' };
    }
    return { valid: false, discountAmount: 0, message: 'Add snacks to your order to use POPCORN code' };
  }

  return { valid: false, discountAmount: 0, message: 'Invalid or expired promo code' };
}

export function computeOrderPricing(
  seats: Seat[],
  concessions: { item: ConcessionItem; quantity: number }[],
  promoCode: string = ''
): PriceSummary {
  const ticketsTotal = calculateTicketsTotal(seats);
  const concessionsTotal = calculateConcessionsTotal(concessions);
  
  const ticketCount = seats.length;
  const rawFee = ticketCount > 0 ? ticketCount * CONVENIENCE_FEE_PER_TICKET : 0;
  
  const promo = calculatePromoDiscount(promoCode, ticketsTotal, concessionsTotal);
  const discount = promo.valid ? promo.discountAmount : 0;
  
  const convenienceFee = Math.round(rawFee * 100) / 100;
  const taxes = Math.round((convenienceFee * TAX_RATE) * 100) / 100;
  
  const rawGrandTotal = ticketsTotal + concessionsTotal + convenienceFee + taxes - discount;
  const grandTotal = Math.max(0, Math.round(rawGrandTotal * 100) / 100);

  return {
    ticketsTotal,
    concessionsTotal,
    convenienceFee,
    taxes,
    discount,
    grandTotal,
  };
}

export function generateBookingReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let segment1 = '';
  let segment2 = '';
  for (let i = 0; i < 4; i++) {
    segment1 += chars.charAt(Math.floor(Math.random() * chars.length));
    segment2 += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `CNV-${segment1}-${segment2}`;
}

export function formatHoldTimer(seconds: number): string {
  if (seconds <= 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function calculateLoyaltyPoints(grandTotal: number): number {
  // 10 points per 1 dollar / currency unit
  return Math.floor(grandTotal * 10);
}
