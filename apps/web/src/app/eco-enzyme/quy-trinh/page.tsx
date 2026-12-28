import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Breadcrumb,
  FermentationTimeline,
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
  return cmsMetadata('/eco-enzyme/quy-trinh', {
    title: 'Quy trình lên men Eco-Enzyme',
    description:
      'Từ vỏ dứa đến chiến binh sinh học — quy trình lên men tự nhiên 01 / 30 / 60 / 90 ngày tại nhà máy FUWA Biotech.',
  });
}

export default async function EcoEnzymeProcessPage() {
  const { ecoProcess, certBadges } = await getAboutContent();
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
        activeKey="quy-trinh"
        tone="subtle"
      />

      {/* 1. Full-bleed Aerial Factory Banner matching new-page-2.webp */}
      <section className="relative w-full overflow-hidden bg-[var(--color-bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ecoProcess.heroImageUrl}
          alt="Nhà máy lên men vỏ dứa FUWA3E"
          className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[420px]"
        />
        <div className="absolute top-3 right-0 left-0 mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
              { label: 'Sức mạnh của enzymes' },
              { label: 'Quy trình lên men' },
            ]}
          />
        </div>
      </section>

      {/* 2. Centered Title + Interactive 01/30/60/90 Timeline */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-10 px-[var(--container-pad)] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase sm:text-sm">
            {ecoProcess.eyebrow}
          </p>
          <h1 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-yellow)] sm:text-5xl">
            {ecoProcess.title}
          </h1>
          <p className="pt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
            {ecoProcess.subtitle}
          </p>
        </div>

        <FermentationTimeline stages={ecoProcess.stages} initialIndex={0} />
      </section>

      {/* 3. Làm sạch theo cách tự nhiên hơn (5 Certifications Strip) */}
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

      {/* 4. Sản phẩm bán chạy */}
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

      {/* 5. Tìm hiểu thêm về chúng tôi? */}
      <DiscoverMoreAboutSection
        tiles={[
          {
            title: 'Hoạt động của enzymes',
            href: ROUTES.ECO_ENZYME_ORIGIN,
            imageUrl: '/images/about/eco-origin-hero.webp',
          },
          {
            title: 'Phân hủy sinh học',
            href: ROUTES.ECO_ENZYME_BIODEGRADATION,
            imageUrl: '/images/home/eco-enzyme.webp',
          },
          {
            title: 'Chứng nhận và Giải thưởng',
            href: ROUTES.ABOUT_CERTIFICATIONS,
            imageUrl: '/images/about/cert-award-banner.webp',
          },
          {
            title: 'Cam kết phát triển bền vững',
            href: ROUTES.ABOUT_RESPONSIBILITY,
            imageUrl: '/images/about/story-journey-1.webp',
          },
        ]}
      />
    </div>
  );
}
