import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageTracking } from '@/features/analytics/tracking';
import { OrderForm } from '@/features/orders/order-form';
import { getProduct, productImage } from '@/features/products/queries';
import { ProductsUnavailable } from '@/features/products/products-unavailable';
import { analyticsEnabled } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const details = await getProduct(slug).catch(() => undefined);
  if (details === undefined) return <ProductsUnavailable />;
  if (!details) notFound();
  const { product, variants } = details;
  const image = productImage(product.image_path);
  const trackingEnabled = analyticsEnabled();

  return (
    <>
      {trackingEnabled && (
        <PageTracking page="product" productId={product.id} />
      )}
      <nav aria-label="Đường dẫn" className="mb-6 text-sm">
        <Link href="/products" className="underline underline-offset-4">
          Sản phẩm
        </Link>{' '}
        / <span aria-current="page">{product.name}</span>
      </nav>
      <article className="grid gap-8 md:grid-cols-2">
        <div>
          {product.is_sample && (
            <p className="mb-3 text-sm text-[var(--color-brand-green)]">
              Dữ liệu minh họa
            </p>
          )}
          <h1 className="text-4xl font-semibold tracking-tight">
            {product.name}
          </h1>
          <p className="mt-4 leading-7">{product.description}</p>
          {image && (
            <Image
              className="mt-6 h-auto rounded-xl"
              src={image}
              alt={product.name}
              width={800}
              height={600}
            />
          )}
        </div>
        {variants.length ? (
          <OrderForm
            key={product.id}
            productId={product.id}
            variants={variants}
            trackingEnabled={trackingEnabled}
          />
        ) : (
          <p>Sản phẩm hiện chưa có phiên bản nhận đăng ký.</p>
        )}
      </article>
    </>
  );
}
