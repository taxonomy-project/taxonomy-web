import 'server-only';
import { cache } from 'react';
import { connection } from 'next/server';
import { catalogClient, webScope } from '@/lib/supabase';
import { mapCatalog } from '@/features/catalog/model';

async function loadRows<T>(
  fetchPage: (
    start: number,
    end: number,
  ) => PromiseLike<{ data: T[] | null; error: unknown; count: number | null }>,
) {
  const rows: T[] = [];
  for (;;) {
    const { data, error, count } = await fetchPage(
      rows.length,
      rows.length + 499,
    );
    if (error || !data) throw new Error('Không thể đọc danh mục.');
    rows.push(...data);
    if (!data.length || rows.length >= (count ?? rows.length)) return rows;
  }
}

export const getCatalog = cache(async () => {
  await connection();
  const live = webScope() === 'live';
  try {
    const client = catalogClient();
    const [products, categories, variants] = await Promise.all([
      loadRows((start, end) => {
        const query = client
          .from('products')
          .select('*', { count: 'exact' })
          .eq('published', true);
        if (live) query.eq('is_sample', false);
        return query.order('name').order('id').range(start, end);
      }),
      loadRows((start, end) =>
        client
          .from('categories')
          .select('id,name,slug', { count: 'exact' })
          .order('name')
          .order('id')
          .range(start, end),
      ),
      loadRows((start, end) =>
        client
          .from('product_variants')
          .select('*', { count: 'exact' })
          .eq('available', true)
          .order('name')
          .order('id')
          .range(start, end),
      ),
    ]);
    const bucket = client.storage.from('product-images');
    return {
      ...mapCatalog(
        products,
        categories,
        variants,
        live,
        (path) => bucket.getPublicUrl(path).data.publicUrl,
      ),
      unavailable: false,
    };
  } catch {
    console.error('Không thể tải danh mục Supabase.');
    return { products: [], categories: [], unavailable: true };
  }
});

export async function getProductBySlug(slug: string) {
  return (await getCatalog()).products.find((p) => p.slug === slug);
}
export async function listProducts(category = 'tat-ca') {
  const { products } = await getCatalog();
  return category === 'tat-ca'
    ? products
    : products.filter((p) => p.category === category);
}
export async function listCategories() {
  return (await getCatalog()).categories;
}
