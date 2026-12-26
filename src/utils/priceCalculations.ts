import type { OrderPricing, ResolvedCartItem } from '../types/store';

export const TAX_RATE = 0.17;
export const TAX_RATE_LABEL = '17%';
export const DELIVERY_CHARGE_PKR = 150;
export const DELIVERY_CHARGE_PAISA = DELIVERY_CHARGE_PKR * 100;

/**
 * Converts a PKR amount to integer paisa for decimal-safe monetary calculations.
 */
export function pkrToPaisa(pkrAmount: number): number {
  return Math.round(pkrAmount * 100);
}

/**
 * Calculates item total in integer paisa: Product Price × Quantity.
 */
export function calculateItemTotalPaisa(unitPricePKR: number, quantity: number): number {
  const safeQty = Math.max(0, Math.floor(quantity));
  return pkrToPaisa(unitPricePKR) * safeQty;
}

/**
 * Calculates subtotal, 17% tax on subtotal, flat Rs. 150 delivery (once per order),
 * and final payable total — all in integer paisa to prevent floating-point drift.
 */
export function calculateOrderPricing(items: ResolvedCartItem[]): OrderPricing {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPaisa = items.reduce((sum, item) => sum + item.lineTotalPaisa, 0);

  if (subtotalPaisa <= 0 || itemCount <= 0) {
    return {
      itemCount: 0,
      subtotalPaisa: 0,
      taxPaisa: 0,
      deliveryPaisa: 0,
      finalTotalPaisa: 0,
    };
  }

  // Exact integer math for 17% tax: (subtotalPaisa * 17) / 100 rounded to nearest paisa
  const taxPaisa = Math.round((subtotalPaisa * 17) / 100);
  const deliveryPaisa = DELIVERY_CHARGE_PAISA;
  const finalTotalPaisa = subtotalPaisa + taxPaisa + deliveryPaisa;

  return {
    itemCount,
    subtotalPaisa,
    taxPaisa,
    deliveryPaisa,
    finalTotalPaisa,
  };
}

/**
 * Formats integer paisa as Pakistani Rupees (e.g., "Rs. 2,000" or "Rs. 1,499.50").
 * Omits ".00" decimals for whole rupee amounts while preserving exact paisa when present.
 */
export function formatPaisa(paisa: number): string {
  const rupees = paisa / 100;
  const isWhole = paisa % 100 === 0;
  const formatted = rupees.toLocaleString('en-PK', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  });
  return `Rs. ${formatted}`;
}

/**
 * Convenience formatter for whole or decimal PKR amounts.
 */
export function formatPKR(pkrAmount: number): string {
  return formatPaisa(pkrToPaisa(pkrAmount));
}
