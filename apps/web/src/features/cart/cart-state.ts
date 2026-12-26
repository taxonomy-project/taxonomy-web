import type { CartItem } from '@/data/types';

export type AddCartItemInput = Omit<CartItem, 'key' | 'selected'> & {
  key?: string;
  selected?: boolean;
};

export const CART_STORAGE_KEY = 'fuwa3e-cart-v2';
export const MAX_ITEM_QUANTITY = 99;

export function buildCartItemKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.trunc(quantity)));
}

export function addCartItem(
  items: CartItem[],
  input: AddCartItemInput,
): CartItem[] {
  const key = input.key ?? buildCartItemKey(input.productId, input.variantId);
  const qtyToAdd = clampQuantity(input.quantity);
  const existing = items.find((item) => item.key === key);

  if (existing) {
    return items.map((item) =>
      item.key === key
        ? {
            ...item,
            ...input,
            key,
            quantity: clampQuantity(item.quantity + qtyToAdd),
            selected: input.selected ?? true,
          }
        : item,
    );
  }

  return [
    ...items,
    {
      ...input,
      key,
      quantity: qtyToAdd,
      selected: input.selected ?? true,
    },
  ];
}

export function setCartItemQuantity(
  items: CartItem[],
  key: string,
  quantity: number,
): CartItem[] {
  if (quantity <= 0) {
    return items.filter((item) => item.key !== key);
  }
  const safeQty = clampQuantity(quantity);
  return items.map((item) =>
    item.key === key ? { ...item, quantity: safeQty } : item,
  );
}

export function toggleCartItemSelected(
  items: CartItem[],
  key: string,
  selected?: boolean,
): CartItem[] {
  return items.map((item) =>
    item.key === key ? { ...item, selected: selected ?? !item.selected } : item,
  );
}

export function toggleAllCartItems(
  items: CartItem[],
  selected: boolean,
): CartItem[] {
  return items.map((item) => ({ ...item, selected }));
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function clearSelectedCartItems(items: CartItem[]): CartItem[] {
  return items.filter((item) => !item.selected);
}

/**
 * Adds or updates a single item for immediate checkout and selects ONLY that item
 * so `/dat-hang` checks out the exact "Mua ngay" choice without accidentally buying
 * unrelated items left in the cart.
 */
export function applyBuyNowItem(
  items: CartItem[],
  input: AddCartItemInput,
): CartItem[] {
  const targetKey =
    input.key ?? buildCartItemKey(input.productId, input.variantId);
  const deselected = items
    .filter((item) => item.key !== targetKey)
    .map((item) => ({ ...item, selected: false }));
  return addCartItem(deselected, {
    ...input,
    key: targetKey,
    selected: true,
  });
}

export interface CartTotals {
  totalCount: number;
  selectedCount: number;
  selectedSubtotal: number;
  selectedSavings: number;
  allSelected: boolean;
}

export function computeCartTotals(items: CartItem[]): CartTotals {
  let totalCount = 0;
  let selectedCount = 0;
  let selectedSubtotal = 0;
  let selectedSavings = 0;

  for (const item of items) {
    totalCount += item.quantity;
    if (!item.selected) continue;
    selectedCount += item.quantity;
    selectedSubtotal += item.unitPrice * item.quantity;
    if (
      typeof item.originalUnitPrice === 'number' &&
      item.originalUnitPrice > item.unitPrice
    ) {
      selectedSavings +=
        (item.originalUnitPrice - item.unitPrice) * item.quantity;
    }
  }

  return {
    totalCount,
    selectedCount,
    selectedSubtotal,
    selectedSavings,
    allSelected: items.length > 0 && items.every((item) => item.selected),
  };
}

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const keys = new Set<string>();
    return parsed.filter((entry): entry is CartItem => {
      if (!entry || typeof entry !== 'object') return false;
      const item = entry as Record<string, unknown>;
      const valid =
        typeof item.key === 'string' &&
        item.key.trim().length > 0 &&
        !keys.has(item.key) &&
        typeof item.productId === 'string' &&
        typeof item.slug === 'string' &&
        typeof item.name === 'string' &&
        typeof item.variantId === 'string' &&
        typeof item.variantLabel === 'string' &&
        typeof item.unitPrice === 'number' &&
        Number.isInteger(item.unitPrice) &&
        item.unitPrice > 0 &&
        item.unitPrice <= 2147483647 &&
        typeof item.quantity === 'number' &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= MAX_ITEM_QUANTITY &&
        typeof item.imageUrl === 'string' &&
        typeof item.selected === 'boolean';
      if (valid && typeof item.key === 'string') keys.add(item.key);
      return valid;
    });
  } catch {
    return [];
  }
}

export function finishPurchase(items: CartItem[], purchased: CartItem[]) {
  const paid = new Map(purchased.map((i) => [i.key, i]));
  return items.flatMap((item) => {
    const before = paid.get(item.key);
    if (
      !before ||
      before.productId !== item.productId ||
      before.variantId !== item.variantId ||
      before.unitPrice !== item.unitPrice
    )
      return [item];
    const remaining = item.quantity - before.quantity;
    return remaining > 0 ? [{ ...item, quantity: remaining }] : [];
  });
}
