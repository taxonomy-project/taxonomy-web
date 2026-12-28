import type { Metadata } from 'next';
import { getCategories, getProduct } from '@/features/products/catalog';
import { ProductEditor } from '@/features/products/editor';

export const metadata: Metadata = { title: 'Chỉnh sửa sản phẩm' };

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [categories, entry] = await Promise.all([
    getCategories(),
    getProduct(id),
  ]);
  return (
    <ProductEditor
      key={JSON.stringify(entry)}
      categories={categories}
      entry={entry}
    />
  );
}
