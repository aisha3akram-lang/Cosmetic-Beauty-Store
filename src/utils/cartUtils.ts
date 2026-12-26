import type { CartItem, OrderConfirmationRecord, Product, ResolvedCartItem } from '../types/store';
import { calculateItemTotalPaisa, pkrToPaisa } from './priceCalculations';

export const CART_STORAGE_KEY = 'cosmetic_beauty_store_cart_v1';
export const LAST_ORDER_STORAGE_KEY = 'cosmetic_beauty_store_last_order_v1';

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is CartItem =>
          entry &&
          typeof entry.productId === 'number' &&
          Number.isFinite(entry.productId) &&
          typeof entry.quantity === 'number' &&
          Number.isFinite(entry.quantity) &&
          entry.quantity > 0
      )
      .map((entry) => ({
        productId: entry.productId,
        quantity: Math.min(99, Math.max(1, Math.floor(entry.quantity))),
      }));
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or restricted-context errors
  }
}

export function resolveCartItems(cart: CartItem[], products: Product[]): ResolvedCartItem[] {
  const byId = new Map<number, Product>();
  for (const product of products) {
    byId.set(product.id, product);
  }

  const resolved: ResolvedCartItem[] = [];
  for (const entry of cart) {
    const product = byId.get(entry.productId);
    if (!product) continue;
    const quantity = Math.min(99, Math.max(1, Math.floor(entry.quantity)));
    resolved.push({
      product,
      quantity,
      unitPricePaisa: pkrToPaisa(product.pricePKR),
      lineTotalPaisa: calculateItemTotalPaisa(product.pricePKR, quantity),
    });
  }
  return resolved;
}

export function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `CBS-${year}-${randomDigits}`;
}

export function saveLastOrder(order: OrderConfirmationRecord): void {
  try {
    window.sessionStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
    // Ignore sessionStorage errors
  }
}

export function loadLastOrder(): OrderConfirmationRecord | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.orderNumber !== 'string') return null;
    return parsed as OrderConfirmationRecord;
  } catch {
    return null;
  }
}
