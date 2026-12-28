import type { Product, ProductVariant } from '../../data/types';
import { PRODUCT_CATEGORY_SLUGS } from '../../lib/routes';
import type { Database } from '@taxonomy/shared/database';

export type CatalogVariant = Omit<ProductVariant, 'price'> & {
  price: number | null;
  originalPrice?: number;
  volume?: string;
  scent?: string;
};
export type CatalogProduct = Omit<
  Product,
  'variants' | 'category' | 'rating' | 'reviewCount'
> & {
  variants: CatalogVariant[];
  category: string;
  rating?: number;
  reviewCount?: number;
  soldLabel?: string;
  highlights?: string[];
  gallery?: string[];
};
export type CatalogCategory = {
  key: string;
  label: string;
  href: string;
  imageUrl: string;
  count: number;
};
type Tables = Database['public']['Tables'];
export function mapCatalog(
  rows: Tables['products']['Row'][],
  categories: Tables['categories']['Row'][],
  variants: Tables['product_variants']['Row'][],
  live: boolean,
  imageUrl: (path: string) => string,
) {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const options = new Map<string, CatalogVariant[]>();
  for (const v of variants) {
    if (!v.available) continue;
    const group = options.get(v.product_id) ?? [];
    group.push({
      id: v.id,
      label: v.name,
      inStock: true,
      price: v.price ?? null,
      originalPrice: v.original_price ?? undefined,
      volume: v.volume || undefined,
      scent: v.scent || undefined,
    });
    options.set(v.product_id, group);
  }
  const products: CatalogProduct[] = rows
    .filter((p) => p.published && (!live || !p.is_sample))
    .map((p) => {
      const category = p.category_id ? byId.get(p.category_id) : undefined;
      const primaryUrl = p.image_path ? imageUrl(p.image_path) : '';
      const galleryPaths = Array.isArray(p.gallery_paths)
        ? p.gallery_paths
        : [];
      const galleryUrls = [
        ...(primaryUrl ? [primaryUrl] : []),
        ...galleryPaths
          .filter((gp) => gp && gp !== p.image_path)
          .map((gp) => (gp.startsWith('/') ? gp : imageUrl(gp))),
      ];
      return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: category?.slug ?? '',
        categoryLabel: category?.name ?? 'Chưa phân loại',
        shortDescription: p.description,
        description: p.description,
        imageUrl: primaryUrl,
        gallery: galleryUrls.length ? galleryUrls : undefined,
        functionCodes: (p.function_codes ?? []) as Product['functionCodes'],
        rating: p.rating ?? undefined,
        reviewCount: p.review_count ?? undefined,
        soldLabel: p.sold_label || undefined,
        highlights: p.highlights?.length ? p.highlights : undefined,
        isBestSeller: Boolean(p.is_best_seller),
        variants: options.get(p.id) ?? [],
        tabs: {
          info: p.description,
          ingredients: p.ingredients ?? '',
          usage: p.instructions ?? '',
          faq: Array.isArray(p.faqs) ? p.faqs : undefined,
        },
      };
    });
  const visible: CatalogCategory[] = [];
  for (const category of categories) {
    const items = products.filter((p) => p.category === category.slug);
    if (!items.length) continue;
    const key = category.slug;
    visible.push({
      key,
      label: category.name,
      count: items.length,
      imageUrl: items.find((p) => p.imageUrl)?.imageUrl ?? '',
      href:
        key === 'tat-ca' || products.some((p) => p.slug === key)
          ? '/san-pham/tat-ca?category=' + key
          : '/san-pham/' + key,
    });
  }
  const categoryOrder = new Map<string, number>(
    PRODUCT_CATEGORY_SLUGS.map((slug, idx) => [slug, idx]),
  );
  visible.sort(
    (a, b) =>
      (categoryOrder.get(a.key) ?? 99) - (categoryOrder.get(b.key) ?? 99) ||
      a.label.localeCompare(b.label, 'vi'),
  );
  return { products, categories: visible };
}
