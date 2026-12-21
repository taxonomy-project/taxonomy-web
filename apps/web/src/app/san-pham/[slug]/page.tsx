import { notFound } from 'next/navigation';
import { getProductBySlug, listProducts } from '@/data/repositories/commerce';
import { categories, CategoryNav } from '@/features/catalog/category-nav';
import { ProductList } from '@/features/catalog/product-list';
import { ProductDetail } from '@/features/catalog/product-detail';
import { isProductCategorySlug } from '@/lib/routes';
import { Suspense } from 'react';

export default async function ProductRoute({
  params,
}: PageProps<'/san-pham/[slug]'>) {
  const { slug } = await params;
  if (isProductCategorySlug(slug)) {
    return (
      <>
        <CategoryNav active={slug} />
        <Suspense fallback={<p className="p-8">Đang tải sản phẩm…</p>}>
          <ProductList
            title={categories.find((c) => c.key === slug)!.label}
            products={listProducts(slug)}
          />
        </Suspense>
      </>
    );
  }
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = listProducts(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  return (
    <>
      <CategoryNav active={product.category} />
      <ProductDetail key={slug} product={product} related={related} />
    </>
  );
}
