import type { Product, ProductVariant, PriceRangeCode } from '@/data/types';
import type { AddCartItemInput } from '@/features/cart/cart-state';

export function cheapest(product: Product) {
  return product.variants
    .filter((v) => v.inStock)
    .sort((a, b) => a.price - b.price)[0];
}

export function priceRange(price: number): PriceRangeCode {
  if (price < 50000) return 'PRC-01';
  if (price < 100000) return 'PRC-02';
  if (price < 150000) return 'PRC-03';
  return 'PRC-04';
}

export function cartInput(
  product: Product,
  variant: ProductVariant,
  quantity: number,
): AddCartItemInput {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    variantId: variant.id,
    variantLabel: variant.label,
    unitPrice: variant.price,
    originalUnitPrice: variant.originalPrice,
    quantity,
    imageUrl: product.imageUrl,
    kind: 'product',
  };
}
