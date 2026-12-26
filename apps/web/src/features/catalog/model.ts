import type { Product, ProductVariant } from '@/data/types';
import type { Database } from '@taxonomy/shared/database';

export type CatalogVariant = Omit<ProductVariant, 'price'> & {
  price: number | null;
};
export type CatalogProduct = Omit<
  Product,
  'variants' | 'category' | 'rating' | 'reviewCount'
> & {
  variants: CatalogVariant[];
  category: string;
  rating?: number;
  reviewCount?: number;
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
    });
    options.set(v.product_id, group);
  }
  const products: CatalogProduct[] = rows
    .filter((p) => p.published && (!live || !p.is_sample))
    .map((p) => {
      const category = p.category_id ? byId.get(p.category_id) : undefined;
      return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: category?.slug ?? '',
        categoryLabel: category?.name ?? 'Chưa phân loại',
        shortDescription: p.description,
        description: p.description,
        imageUrl: p.image_path ? imageUrl(p.image_path) : '',
        functionCodes: [],
        variants: options.get(p.id) ?? [],
        tabs: {
          info: p.description,
          ingredients: p.ingredients ?? '',
          usage: p.instructions ?? '',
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
  return { products, categories: visible };
}
