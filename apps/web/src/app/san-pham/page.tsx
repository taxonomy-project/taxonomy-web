import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import Link from 'next/link';
import Image from 'next/image';
import { NeedPosterCard, SectionHeading } from '@taxonomy/ui';
import { getCatalog } from '@/data/repositories/commerce';
import { ProductGrid } from '@/features/catalog/product-grid';
import { ROUTES } from '@/lib/routes';

export function generateMetadata() {
  return cmsMetadata('/san-pham', { title: 'Sản phẩm' });
}

export default async function ProductHub() {
  const { products, categories, unavailable } = await getCatalog();
  const hero = products.find((p) => p.imageUrl);
  return (
    <>
      {analyticsEnabled() && <PageTracking page="products" />}
      <section className="bg-[var(--color-brand-green-tint)]">
        <div
          className={
            'mx-auto grid max-w-[var(--container-max)] items-center gap-8 px-[var(--container-pad)] py-12 lg:py-16 ' +
            (hero ? 'md:grid-cols-2' : 'text-center')
          }
        >
          <div className="space-y-6">
            <p className="font-bold tracking-widest text-[var(--color-brand-green)]">
              FUWA3E · ECO-ENZYME
            </p>
            <h1 className="text-4xl leading-tight font-extrabold text-[var(--color-brand-brown)] lg:text-6xl">
              Chăm sóc từng góc nhà
            </h1>
            {products.length ? (
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-brand-green)] px-6 font-bold text-white hover:bg-[var(--color-brand-green-hover)]"
                href={ROUTES.PRODUCTS_ALL}
              >
                Tất cả sản phẩm
              </Link>
            ) : (
              <p role="status">
                {unavailable
                  ? 'Chưa thể tải danh mục. Vui lòng thử lại sau.'
                  : 'Chưa có sản phẩm được đăng bán.'}
              </p>
            )}
          </div>
          {hero && (
            <Image
              unoptimized
              priority
              width={800}
              height={600}
              className="max-h-96 w-full rounded-[var(--radius-xl)] object-contain"
              alt={hero.name}
              src={hero.imageUrl}
            />
          )}
        </div>
      </section>
      {products.length > 0 && (
        <div className="mx-auto max-w-[var(--container-max)] space-y-16 px-[var(--container-pad)] py-12 lg:py-20">
          {categories.length > 0 && (
            <section>
              <SectionHeading title="Danh mục theo nhu cầu" />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {categories.map(({ key, label, count, href, imageUrl }, i) => (
                  <NeedPosterCard
                    key={key}
                    title={label}
                    subtitle={count + ' sản phẩm'}
                    href={href}
                    imageUrl={imageUrl}
                    accent={(['green', 'yellow', 'brown'] as const)[i % 3]}
                    className="aspect-[4/3]! wrap-anywhere"
                  />
                ))}
              </div>
            </section>
          )}
          <section>
            <SectionHeading title="Khám phá sản phẩm" className="mb-8" />
            <ProductGrid products={products.slice(0, 6)} />
          </section>
        </div>
      )}
      <section className="bg-[var(--color-brand-yellow-soft)] px-6 py-16 text-center">
        <SectionHeading
          title="Eco-enzymes"
          subtitle="Từ vỏ dứa đến sản phẩm làm sạch, khám phá hành trình lên men trong 90 ngày của FUWA3E."
        />
        <Link
          className="mt-6 inline-block font-bold text-[var(--color-brand-green)] underline underline-offset-4"
          href={ROUTES.ECO_ENZYME_PROCESS}
        >
          Tìm hiểu quy trình →
        </Link>
      </section>
    </>
  );
}
