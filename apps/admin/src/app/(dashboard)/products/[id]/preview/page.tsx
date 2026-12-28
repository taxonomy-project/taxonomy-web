import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Eye, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getProduct } from '@/features/products/catalog';
import { ProductPreview } from '@/features/products/preview';

export const metadata: Metadata = { title: 'Xem trước sản phẩm' };

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { product, image, variants } = await getProduct(id);
  return (
    <section className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="admin-title">Xem trước sản phẩm</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            Bản xem thử · {product.published ? 'Đã xuất bản' : 'Chưa xuất bản'}
          </p>
        </div>
        <Button asChild>
          <Link href={'/products/' + id}>
            <FileText size={16} aria-hidden />
            Chỉnh sửa
          </Link>
        </Button>
      </header>
      <ProductPreview
        product={{ ...product, variants, removed: [] }}
        image={image}
      />
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button asChild variant="outline">
          <Link href="/products">
            <ArrowLeft size={16} aria-hidden />
            Quay lại danh sách
          </Link>
        </Button>
        <Button type="button" variant="soft" disabled>
          <Eye size={16} aria-hidden />
          Xem trước
        </Button>
        <Button asChild>
          <Link href={'/products/' + id}>
            <FileText size={16} aria-hidden />
            Chỉnh sửa &amp; xuất bản
          </Link>
        </Button>
      </div>
    </section>
  );
}
