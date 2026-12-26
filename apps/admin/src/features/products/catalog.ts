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
    },
    variants: variants.data.map(({ id, name, available, price }) => ({
      id,
      name,
      available,
      price: price ?? null,
    })),
    image,
  };
}
