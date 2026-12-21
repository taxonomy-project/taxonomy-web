'use client';

import { useCart, type AddCartItemInput } from '@/features/cart/cart-context';
import { buildCartItemKey } from '@/features/cart/cart-state';

export function useBuyNow() {
  const { buyNow, updateQty } = useCart();
  return (item: AddCartItemInput) => {
    // Keep a regular cart line intact. Reopening the same direct order replaces its quantity.
    const key = 'direct::' + buildCartItemKey(item.productId, item.variantId);
    buyNow({ ...item, key });
    updateQty(key, item.quantity);
  };
}
