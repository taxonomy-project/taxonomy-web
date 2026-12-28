import { products as STATIC_PRODUCTS } from '../../data/products';
import { ROUTES } from '../../lib/routes';
import type { CatalogProduct } from './model';

export type DisplayCatalogProduct = CatalogProduct & {
  hrefOverride?: string;
};

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  've-sinh-nha-cua': '/images/products/nuoc-lau-san.webp',
  've-sinh-nha-bep': '/images/products/nuoc-rua-chen.webp',
  've-sinh-hang-ngay': '/images/products/nuoc-rua-tay.webp',
};

export function categoryFallbackImage(categorySlug: string): string {
  return (
    CATEGORY_FALLBACK_IMAGES[categorySlug] ??
    '/images/products/nuoc-rua-chen.webp'
  );
}

const BEST_SELLER_FALLBACK_ORDER = [
  {
    slug: 'nuoc-rua-chen',
    imageUrl: '/images/home/categories/nrc-500ml.webp',
  },
  {
    slug: 'nuoc-giat-huong-cam',
    imageUrl: '/images/home/categories/nghc-500ml.webp',
  },
  {
    slug: 'nuoc-rua-tay-dang-bot',
    imageUrl: '/images/home/categories/nrtdb-500ml.webp',
  },
];

/**
 * Prefer live Supabase products that already have an image.
 * If none of the DB products have an image yet (e.g. sample-only test DB),
 * temporarily showcase real FUWA3E product imagery without demo prices.
 */
export function pickFeaturedProducts(
  catalogProducts: CatalogProduct[],
  count: number,
): DisplayCatalogProduct[] {
  const withImage = catalogProducts.filter((product) =>
    Boolean(product.imageUrl),
  );
  if (withImage.length > 0) {
    const order = new Map(
      BEST_SELLER_FALLBACK_ORDER.map((entry, idx) => [entry.slug, idx]),
    );
    const bestSellers = withImage
      .filter((product) => product.isBestSeller)
      .sort((a, b) => (order.get(a.slug) ?? 99) - (order.get(b.slug) ?? 99));
    const others = withImage.filter((product) => !product.isBestSeller);
    return [...bestSellers, ...others].slice(0, count);
  }

  const prioritized = BEST_SELLER_FALLBACK_ORDER.map((entry) => {
    const found = STATIC_PRODUCTS.find((p) => p.slug === entry.slug);
    return found ? { ...found, imageUrl: entry.imageUrl } : null;
  }).filter((item): item is (typeof STATIC_PRODUCTS)[number] => item !== null);

  const rest = STATIC_PRODUCTS.filter(
    (p) => !BEST_SELLER_FALLBACK_ORDER.some((e) => e.slug === p.slug),
  );

  return [...prioritized, ...rest].slice(0, count).map((item) => ({
    id: `showcase-${item.id}`,
    slug: item.slug,
    name: item.name,
    category: item.category,
    categoryLabel: item.categoryLabel,
    shortDescription: item.shortDescription,
    description: item.shortDescription,
    imageUrl: item.imageUrl,
    functionCodes: item.functionCodes,
    variants: [],
    tabs: item.tabs,
    isBestSeller: item.isBestSeller,
    hrefOverride: ROUTES.PRODUCTS_ALL,
  }));
}
