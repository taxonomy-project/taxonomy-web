import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTracking } from '@/features/analytics/tracking';
import { listProducts } from '@/features/products/queries';
import { ProductsUnavailable } from '@/features/products/products-unavailable';
import { analyticsEnabled } from '@/lib/supabase';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/products', { title: 'Sản phẩm' });
}
export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  const products = await listProducts().catch(() => null);
  if (!products) return <ProductsUnavailable />;
  return (
    <>
      {analyticsEnabled() && <PageTracking page="products" />}
      <h1 className="mb-6 text-4xl font-semibold tracking-tight">Sản phẩm</h1>
      {products.length === 0 ? (
        <p>Chưa có sản phẩm được công bố.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="rounded-2xl border border-[var(--color-brand-green)]/15 bg-white p-6"
            >
              {product.is_sample && (
                <p className="mb-3 text-sm text-[var(--color-brand-green)]">
                  Dữ liệu minh họa
                </p>
              )}
              <h2 className="text-xl font-semibold">
                <Link
                  className="underline decoration-[var(--color-brand-green)]/40 underline-offset-4"
                  href={'/products/' + product.slug}
                >
                  {product.name}
                </Link>
              </h2>
              {product.description && (
                <p className="mt-3 text-sm leading-6">{product.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
