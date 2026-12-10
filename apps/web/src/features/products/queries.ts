import 'server-only';
import { catalogClient, webScope } from '@/lib/supabase';

const fields = 'id, slug, name, description, is_sample, image_path';

function publishedProducts() {
  const client = catalogClient();
  const query = client.from('products').select(fields).eq('published', true);
  return {
    client,
    query: webScope() === 'live' ? query.eq('is_sample', false) : query,
  };
}

export async function listProducts() {
  const { query } = publishedProducts();
  const { data, error } = await query.order('name').order('id').limit(60);
  if (error) throw new Error('Không thể tải danh mục.');
  return data;
}

export async function getProduct(slug: string) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 120) return null;
  const { client, query } = publishedProducts();
  const { data: product, error } = await query.eq('slug', slug).maybeSingle();
  if (error) throw new Error('Không thể tải sản phẩm.');
  if (!product) return null;
  const variants = await client
    .from('product_variants')
    .select('id, name')
    .eq('product_id', product.id)
    .eq('available', true)
    .order('name');
  if (variants.error) throw new Error('Không thể tải phiên bản.');
  return { product, variants: variants.data };
}

export function productImage(path: string | null) {
  if (!path) return null;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return base
    ? new URL(
        '/storage/v1/object/public/product-images/' + path,
        base,
      ).toString()
    : null;
}
