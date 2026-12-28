import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Breadcrumb,
  fuwaButtonClasses,
  SectionHeading,
  SubNavBar,
} from '@taxonomy/ui';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import { ECO_ENZYME_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ProductGrid } from '@/features/catalog/product-grid';
import { pickFeaturedProducts } from '@/features/catalog/featured';
import { listProducts } from '@/data/repositories/commerce';
import { DiscoverMoreAboutSection } from '@/features/about/discover-more-section';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/eco-enzyme/khoi-nguon', {
    title: 'Cách thức hoạt động của Eco-Enzymes',
    description:
      'Tìm hiểu cơ chế làm sạch sinh học của 4 nhóm enzyme tự nhiên (Amylases, Pectinases, Proteases, Cellulases) và chất hoạt động bề mặt gốc thực vật.',
  });
}

export default async function EcoEnzymeOriginPage() {
  const { ecoOrigin, certBadges } = await getAboutContent();
  const allProducts = await listProducts();
  const bestSellers = allProducts.filter((p) => p.isBestSeller).slice(0, 3);
  const featuredProducts =
    bestSellers.length >= 3
      ? bestSellers
      : pickFeaturedProducts(allProducts, 3);

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={ECO_ENZYME_SUB_NAV_ITEMS}
        activeKey="khoi-nguon"
        tone="subtle"
      />

      {/* 1. Hero matching new-page-1.webp */}
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[var(--color-brand-green)] text-white lg:min-h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ecoOrigin.heroImageUrl}
          alt={ecoOrigin.title}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-brand-brown)]/65 via-[var(--color-brand-green)]/40 to-transparent"
        />
        <div className="absolute top-3 right-0 left-0 mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
              { label: 'Sức mạnh của enzymes' },
              { label: 'Cách thức hoạt động của enzymes' },
            ]}
          />
        </div>
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--container-pad)] py-16 lg:py-20">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase">
              {ecoOrigin.eyebrow}
            </p>
            <h1 className="text-3xl leading-tight font-extrabold text-white sm:text-5xl">
              {ecoOrigin.title}
            </h1>
            <p className="text-sm leading-relaxed text-white/95 sm:text-[15px]">
              {ecoOrigin.subtitle}
            </p>
            <div className="pt-2">
              <a
                href="#co-che-lam-sach"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/80 bg-white/15 px-6 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[var(--color-brand-green)]"
              >
                Xem cách eco-enzymes làm sạch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Eco-enzyme là gì? (Left Factory Barrels Photo + Right Copy) */}
      <section className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-2 lg:gap-14 lg:py-18">
        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/eco-enzyme.webp"
            alt="Bồn lên men Eco-Enzyme tại nhà máy FUWA3E"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
            {ecoOrigin.whatIsEyebrow}
          </p>
          <h2 className="text-3xl font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
            {ecoOrigin.whatIsTitle}
          </h2>
          {ecoOrigin.whatIsParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 3. Mỗi enzyme một chuyên môn (Soft-Yellow Band with 4 Cards) */}
      <section className="bg-[var(--color-brand-yellow-soft)]/70 py-14 lg:py-18">
        <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-[var(--container-pad)]">
          <SectionHeading
            title="Mỗi enzyme một chuyên môn"
            subtitle="Không phải mọi vết bẩn đều có cùng cấu trúc. Vì vậy, mỗi nhóm enzyme đảm nhiệm một vai trò riêng trong quá trình phân giải chất bẩn hữu cơ."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ecoOrigin.enzymeTypes.map((enzyme) => (
              <article
                key={enzyme.name}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white shadow-xs"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-subtle)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={enzyme.imageUrl}
                    alt={enzyme.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1.5 p-4">
                  <h3 className="text-lg font-extrabold text-[var(--color-brand-green)]">
                    {enzyme.name}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--color-brand-brown)]">
                    {enzyme.target}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Từ phân giải đến làm sạch (01/02/03 Left + Factory Line Photo Right) */}
      <section
        id="co-che-lam-sach"
        className="mx-auto grid max-w-[var(--container-max)] scroll-mt-24 items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              TỪ PHÂN GIẢI ĐẾN LÀM SẠCH
            </p>
            <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
              Enzyme phối hợp cùng chất hoạt động bề mặt
            </h2>
          </div>

          <div className="divide-y divide-[var(--color-border-subtle)]">
            {ecoOrigin.mechanismSteps.map((item) => (
              <div key={item.step} className="space-y-1.5 py-4 first:pt-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-extrabold text-[var(--color-brand-brown)] sm:text-lg">
                    {item.title}
                  </h3>
                  <span className="text-sm font-bold text-[var(--color-text-muted)] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about/story-journey-2.webp"
            alt="Dây chuyền sản xuất chế phẩm sinh học Eco-Enzyme FUWA3E"
            className="aspect-[4/4] w-full object-cover"
          />
        </div>
      </section>

      {/* 5. Làm sạch theo cách tự nhiên hơn (5 Certifications Strip) */}
      <section className="bg-[var(--color-brand-yellow-soft)]/70 py-12">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
          <SectionHeading
            title="Làm sạch theo cách tự nhiên hơn"
            subtitle="Công nghệ enzyme phản ánh cách tiếp cận có trách nhiệm của FUWA3E trong chọn nguyên liệu và phát triển sản phẩm."
          />
          <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {certBadges.map((cert) => (
              <Link
                key={cert.id}
                href={cert.href}
                className="group flex flex-col items-center gap-2.5 text-center transition hover:-translate-y-1"
              >
                <div className="flex h-20 w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.imageUrl}
                    alt={cert.fullName}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold text-[var(--color-brand-green)] uppercase">
                  {cert.fullName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sản phẩm bán chạy */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-14 lg:py-18">
        <SectionHeading
          title="Sản phẩm bán chạy"
          subtitle="Những giải pháp làm sạch hiệu quả vượt trội, đáng tin cậy để giữ cho ngôi nhà luôn sạch thơm qua từng ngày."
        />
        {featuredProducts.length > 0 && (
          <ProductGrid products={featuredProducts} />
        )}
        <div className="text-center">
          <Link
            href={ROUTES.PRODUCTS_ALL}
            className={fuwaButtonClasses({ variant: 'primary', size: 'md' })}
          >
            TẤT CẢ SẢN PHẨM
          </Link>
        </div>
      </section>

      {/* 7. Tìm hiểu thêm về chúng tôi? */}
      <DiscoverMoreAboutSection />
    </div>
  );
}
