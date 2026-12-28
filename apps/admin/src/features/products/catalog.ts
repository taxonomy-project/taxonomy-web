import 'server-only';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';

export const catalogSession = cache(() =>
  requirePermission(permissions.manageProducts),
);

export async function getCategories() {
  const { client } = await catalogSession();
  const { data, error } = await client
    .from('categories')
    .select('id,name,slug')
    .order('name');
  if (error) throw new Error('Không tải được danh mục.');
  return data;
}

export async function getProduct(id: string) {
  const { client } = await catalogSession();
  if (!z.uuid().safeParse(id).success) notFound();
  const [product, variants] = await Promise.all([
    client.from('products').select('*').eq('id', id).maybeSingle(),
    client
      .from('product_variants')
      .select('*')
      .eq('product_id', id)
      .order('name'),
  ]);
  if (product.error || variants.error)
    throw new Error('Không tải được sản phẩm.');
  if (!product.data) notFound();
  const image = product.data.image_path
    ? client.storage
        .from('product-images')
        .getPublicUrl(product.data.image_path).data.publicUrl
    : null;
  const {
    id: productId,
    slug,
    name,
    image_path,
    published,
    is_sample,
    description,
    category_id,
    ingredients,
    instructions,
    gallery_paths,
    function_codes,
    sold_label,
    highlights,
    is_best_seller,
    faqs,
  } = product.data;
  return {
    product: {
      id: productId,
      slug,
      name,
      image_path,
      published,
      is_sample,
      description,
      category_id,
      ingredients: ingredients ?? '',
      instructions: instructions ?? '',
      gallery_paths: Array.isArray(gallery_paths) ? gallery_paths : [],
      function_codes: (Array.isArray(function_codes)
        ? function_codes
        : []) as Array<
        | 'FNC-01'
        | 'FNC-02'
        | 'FNC-03'
        | 'FNC-04'
        | 'FNC-05'
        | 'FNC-06'
        | 'FNC-07'
      >,
      sold_label: sold_label ?? '',
      highlights: Array.isArray(highlights) ? highlights : [],
      is_best_seller: Boolean(is_best_seller),
      faqs: Array.isArray(faqs) ? faqs : [],
    },
    variants: variants.data.map(
      ({ id, name, available, price, original_price, volume, scent }) => ({
        id,
        name,
        available,
        price: price ?? null,
        original_price: original_price ?? null,
        volume: volume ?? '',
        scent: scent ?? '',
      }),
    ),
    image,
  };
}
