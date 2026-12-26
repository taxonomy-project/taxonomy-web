import type { PriceRangeCode } from '@/data/types';
import type { AddCartItemInput } from '@/features/cart/cart-state';
import type { CatalogProduct, CatalogVariant } from './model';

type PricedVariant = CatalogVariant & { price: number };
export function priced(v?: CatalogVariant): v is PricedVariant {
  return (
    !!v?.inStock &&
    typeof v.price === 'number' &&
    Number.isSafeInteger(v.price) &&
    v.price > 0
  );
}
export function cheapest(product: CatalogProduct): PricedVariant | undefined {
  return product.variants.filter(priced).sort((a, b) => a.price - b.price)[0];
}
export function priceRange(price: number): PriceRangeCode {
  if (price < 50000) return 'PRC-01';
  if (price < 100000) return 'PRC-02';
  if (price < 150000) return 'PRC-03';
  return 'PRC-04';
}
export function cartInput(
  product: CatalogProduct,
  variant: PricedVariant,
  quantity: number,
): AddCartItemInput {
  return {
    productId: product.id,
    slug: product.slug,
    categorySlug: product.category || undefined,
    name: product.name,
    variantId: variant.id,
    variantLabel: variant.label,
    unitPrice: variant.price,
    quantity,
    imageUrl: product.imageUrl,
    kind: 'product',
  };
}
