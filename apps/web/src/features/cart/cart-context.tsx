'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import type { CartItem } from '@/data/types';
import { useAuth } from '@/features/auth/auth-context';
import { buildLoginRedirectUrl, ROUTES } from '@/lib/routes';
import {
  addCartItem,
  applyBuyNowItem,
  CART_STORAGE_KEY,
  clearSelectedCartItems,
  computeCartTotals,
  finishPurchase,
  parseStoredCart,
  removeCartItem,
  setCartItemQuantity,
  toggleAllCartItems,
  toggleCartItemSelected,
  type AddCartItemInput,
} from './cart-state';

export type { AddCartItemInput };

export interface CartContextValue {
  items: CartItem[];
  selectedItems: CartItem[];
  hydrated: boolean;
  totalCount: number;
  selectedCount: number;
  selectedSubtotal: number;
  selectedSavings: number;
  allSelected: boolean;
  addItem: (item: AddCartItemInput) => void;
  updateQty: (key: string, quantity: number) => void;
  toggleSelect: (key: string, selected?: boolean) => void;
  toggleAll: (selected: boolean) => void;
  removeItem: (key: string) => void;
  completeOrder: (items: CartItem[]) => void;
  clearSelected: () => void;
  buyNow: (item: AddCartItemInput) => void;
}

const EMPTY_CART: CartItem[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: CartItem[] = EMPTY_CART;

function emitCartChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeCart(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_STORAGE_KEY) {
      emitCartChange();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    cachedSnapshot = parseStoredCart(raw);
    return cachedSnapshot;
  } catch {
    return cachedSnapshot;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function updateStoredCart(updater: (prev: CartItem[]) => CartItem[]) {
  const prev = getCartSnapshot();
  const next = updater(prev);
  const serialized = JSON.stringify(next);

  cachedSnapshot = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serialized);
      cachedRaw = serialized;
    } catch {
      // Keep in-memory state if localStorage is unavailable or full.
    }
  }
  emitCartChange();
}

const noopSubscribe = () => () => {};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const addItem = useCallback((input: AddCartItemInput) => {
    updateStoredCart((prev) => addCartItem(prev, input));
  }, []);

  const updateQty = useCallback((key: string, quantity: number) => {
    updateStoredCart((prev) => setCartItemQuantity(prev, key, quantity));
  }, []);

  const toggleSelect = useCallback((key: string, selected?: boolean) => {
    updateStoredCart((prev) => toggleCartItemSelected(prev, key, selected));
  }, []);

  const toggleAll = useCallback((selected: boolean) => {
    updateStoredCart((prev) => toggleAllCartItems(prev, selected));
  }, []);

  const removeItem = useCallback((key: string) => {
    updateStoredCart((prev) => removeCartItem(prev, key));
  }, []);

  const completeOrder = useCallback(
    (purchased: CartItem[]) =>
      updateStoredCart((items) => finishPurchase(items, purchased)),
    [],
  );
  const clearSelected = useCallback(() => {
    updateStoredCart((prev) => clearSelectedCartItems(prev));
  }, []);

  const buyNow = useCallback(
    (input: AddCartItemInput) => {
      updateStoredCart((prev) => applyBuyNowItem(prev, input));
      if (isAuthenticated) {
        router.push(ROUTES.CHECKOUT);
      } else {
        router.push(buildLoginRedirectUrl(ROUTES.CHECKOUT));
      }
    },
    [isAuthenticated, router],
  );

  const totals = useMemo(() => computeCartTotals(items), [items]);
  const selectedItems = useMemo(
    () => items.filter((item) => item.selected),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      selectedItems,
      hydrated,
      ...totals,
      addItem,
      updateQty,
      toggleSelect,
      toggleAll,
      removeItem,
      clearSelected,
      completeOrder,
      buyNow,
    }),
    [
      items,
      selectedItems,
      hydrated,
      totals,
      addItem,
      updateQty,
      toggleSelect,
      toggleAll,
      removeItem,
      clearSelected,
      completeOrder,
      buyNow,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart phải được sử dụng bên trong CartProvider.');
  }
  return ctx;
}
