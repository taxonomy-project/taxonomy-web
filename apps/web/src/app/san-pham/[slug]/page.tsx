import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { cmsMetadata } from '@/lib/cms';
import { getCatalog, getProductFeedback } from '@/data/repositories/commerce';
import { CategoryNav } from '@/features/catalog/category-nav';
import { ProductList } from '@/features/catalog/product-list';
import { ProductDetail } from '@/features/catalog/product-detail';
import { isProductCategorySlug, ROUTES } from '@/lib/routes';

type Props = PageProps<'/san-pham/[slug]'>;
async function resolveCatalogRoute({ params, searchParams }: Props) {
  const [{ slug }, query, { categories, products, unavailable }] =
    await Promise.all([params, searchParams, getCatalog()]);
  const all = slug === 'tat-ca';
  const product =
    !all || query.product === slug
      ? (products.find((p) => p.id === slug) ??
        products.find((p) => p.slug === slug))
      : undefined;
  const category = categories.find(
    (c) => c.key === (product ? product.category : all ? query.category : slug),
  );
  return { slug, categories, products, category, product, unavailable };
}

export default async function ProductRoute(props: Props) {
  const { slug, categories, products, product, category, unavailable } =
    await resolveCatalogRoute(props);
  if (unavailable)
    return (
      <p role="status" className="p-10 text-center">
        Chưa thể tải danh mục sản phẩm. Vui lòng thử lại sau.
      </p>
    );
  if (!product && !category && !isProductCategorySlug(slug)) notFound();
  const active = category ? 'category-' + category.key : undefined;
  const items = category
    ? products.filter((p) => p.category === category.key)
    : products;
  const feedback = product
    ? await getProductFeedback(product.id)
    : { reviews: [], questions: [] };
  return (
    <>
      {analyticsEnabled() && (
        <PageTracking
          page={product ? 'product' : 'products'}
          productId={product?.id}
        />
      )}
      <CategoryNav active={active} categories={categories} />
      {product ? (
        <ProductDetail
          key={product.id}
          product={product}
          categoryHref={category?.href ?? ROUTES.PRODUCTS_ALL}
          related={items.filter((p) => p.id !== product.id).slice(0, 3)}
          reviews={feedback.reviews}
          questions={feedback.questions}
        />
      ) : (
        <Suspense fallback={<p className="p-8">Đang tải sản phẩm…</p>}>
          <ProductList
            title={category?.label ?? 'Tất cả sản phẩm'}
            products={items}
          />
        </Suspense>
      )}
    </>
  );
}

export async function generateMetadata(props: Props) {
  const { slug, product, category } = await resolveCatalogRoute(props);
  const alternates = product
    ? ['/san-pham/' + product.slug, '/san-pham/' + product.id]
    : [];
  return cmsMetadata(
    '/san-pham/' + slug,
    {
      title: product?.name ?? category?.label ?? 'Tất cả sản phẩm',
    },
    alternates,
  );
}
