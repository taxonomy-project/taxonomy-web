import { describe, expect, it } from 'vitest';
import {
  addCartItem,
  applyBuyNowItem,
  buildCartItemKey,
  clearSelectedCartItems,
  computeCartTotals,
  parseStoredCart,
  removeCartItem,
  setCartItemQuantity,
  toggleAllCartItems,
  toggleCartItemSelected,
  type AddCartItemInput,
} from './cart-state';

const SAMPLE_ITEM_A: AddCartItemInput = {
  productId: 'sp-lau-san',
  slug: 'nuoc-lau-san',
  name: 'Nước lau sàn Fuwa3e',
  variantId: '1l-cam',
  variantLabel: '1L • Hương cam',
  unitPrice: 98000,
  originalUnitPrice: 118000,
  quantity: 2,
  imageUrl: '/images/lau-san.png',
};

const SAMPLE_ITEM_B: AddCartItemInput = {
  productId: 'sp-rua-chen',
  slug: 'nuoc-rua-chen',
  name: 'Nước rửa chén Fuwa3e',
  variantId: '500ml',
  variantLabel: '500ml',
  unitPrice: 65000,
  quantity: 1,
  imageUrl: '/images/rua-chen.png',
};

describe('cart state helpers', () => {
  it('adds items, merges duplicate variants, and clamps quantity', () => {
    let items = addCartItem([], SAMPLE_ITEM_A);
    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(2);
    expect(items[0]?.selected).toBe(true);

    items = addCartItem(items, { ...SAMPLE_ITEM_A, quantity: 3 });
    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(5);

    items = setCartItemQuantity(
      items,
      buildCartItemKey('sp-lau-san', '1l-cam'),
      200,
    );
    expect(items[0]?.quantity).toBe(99);
  });

  it('removes item when quantity drops to 0 or removeCartItem is called', () => {
    const keyA = buildCartItemKey('sp-lau-san', '1l-cam');
    let items = addCartItem([], SAMPLE_ITEM_A);
    items = addCartItem(items, SAMPLE_ITEM_B);

    items = setCartItemQuantity(items, keyA, 0);
    expect(items).toHaveLength(1);
    expect(items[0]?.productId).toBe('sp-rua-chen');

    items = removeCartItem(items, buildCartItemKey('sp-rua-chen', '500ml'));
    expect(items).toHaveLength(0);
  });

  it('computes totals and savings only for selected items', () => {
    const keyB = buildCartItemKey('sp-rua-chen', '500ml');
    let items = addCartItem([], SAMPLE_ITEM_A);
    items = addCartItem(items, SAMPLE_ITEM_B);

    expect(computeCartTotals(items)).toEqual({
      totalCount: 3,
      selectedCount: 3,
      selectedSubtotal: 261000,
      selectedSavings: 40000,
      allSelected: true,
    });

    items = toggleCartItemSelected(items, keyB, false);
    expect(computeCartTotals(items)).toEqual({
      totalCount: 3,
      selectedCount: 2,
      selectedSubtotal: 196000,
      selectedSavings: 40000,
      allSelected: false,
    });

    items = clearSelectedCartItems(items);
    expect(items).toHaveLength(1);
    expect(items[0]?.productId).toBe('sp-rua-chen');

    items = toggleAllCartItems(items, true);
    expect(items[0]?.selected).toBe(true);
  });

  it('applyBuyNowItem selects only the immediate checkout item', () => {
    let items = addCartItem([], SAMPLE_ITEM_A);
    items = applyBuyNowItem(items, SAMPLE_ITEM_B);

    expect(items).toHaveLength(2);
    expect(items.find((i) => i.productId === 'sp-lau-san')?.selected).toBe(
      false,
    );
    expect(items.find((i) => i.productId === 'sp-rua-chen')?.selected).toBe(
      true,
    );
  });

  it('safely parses corrupted or partial localStorage payloads', () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart('{invalid-json')).toEqual([]);
    expect(parseStoredCart(JSON.stringify([{ broken: true }]))).toEqual([]);

    const valid = addCartItem([], SAMPLE_ITEM_A);
    expect(parseStoredCart(JSON.stringify(valid))).toEqual(valid);
  });
});
