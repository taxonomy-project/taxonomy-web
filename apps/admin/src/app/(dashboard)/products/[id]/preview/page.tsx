import { getProduct } from '@/features/products/catalog';
import Link from 'next/link';
import { ProductPreview } from '@/features/products/preview';
export default async function PreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { product, image, variants } = await getProduct(id);
  return (
    <section className="space-y-5">
      <Link href={'/products/' + id}>← Chỉnh sửa</Link>
      <h1 className="admin-title">Xem trước sản phẩm</h1>
      <ProductPreview
        product={{ ...product, variants, removed: [] }}
        image={image}
      />
    </section>
  );
}
