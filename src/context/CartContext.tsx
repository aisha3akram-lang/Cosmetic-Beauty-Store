import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../data/products';
import type { CartItem, OrderPricing, Product, ResolvedCartItem } from '../types/store';
import {
  loadCartFromStorage,
  resolveCartItems,
  saveCartToStorage,
} from '../utils/cartUtils';
import { calculateOrderPricing } from '../utils/priceCalculations';

interface ToastState {
  productName: string;
  quantity: number;
  id: number;
}

interface CartContextValue {
  items: ResolvedCartItem[];
  pricing: OrderPricing;
  isDrawerOpen: boolean;
  toast: ToastState | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissToast: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadCartFromStorage();
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const items = useMemo(() => resolveCartItems(cart, PRODUCTS), [cart]);
  const pricing = useMemo(() => calculateOrderPricing(items), [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const qtyToAdd = Math.min(99, Math.max(1, Math.floor(quantity)));
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + qtyToAdd) }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity: qtyToAdd }];
    });
    setToast({
      productName: product.name,
      quantity: qtyToAdd,
      id: Date.now(),
    });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const nextQty = Math.floor(quantity);
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(99, nextQty);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      pricing,
      isDrawerOpen,
      toast,
      openDrawer,
      closeDrawer,
      dismissToast,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      pricing,
      isDrawerOpen,
      toast,
      openDrawer,
      closeDrawer,
      dismissToast,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
}
