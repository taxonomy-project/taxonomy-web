import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FermentationTimeline,
  FuwaButton,
  SectionHeading,
  SubNavBar,
} from '@taxonomy/ui';
import { ECO_ENZYME_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ProductGrid } from '@/features/catalog/product-grid';
import { listProducts } from '@/data/repositories/commerce';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/eco-enzyme/quy-trinh', {
    title: 'Quy trình lên men Eco-Enzyme 90 ngày',
    description:
      'Theo dõi 4 giai đoạn lên men tự nhiên 01 / 30 / 60 / 90 ngày từ vỏ dứa Thanh Hóa tại nhà máy FUWA Biotech.',
  });
}

export default async function EcoEnzymeProcessPage() {
  const { ecoProcess, certBadges } = await getAboutContent();
  const products = await listProducts();

  return (
    <div className="w-full">
      <SubNavBar
        items={ECO_ENZYME_SUB_NAV_ITEMS}
        activeKey="quy-trinh"
        tone="subtle"
      />

      {/* Hero */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-14 lg:py-18">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-8">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
            {ecoProcess.eyebrow}
          </p>
          <h1 className="text-[clamp(30px,4.2vw,52px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
            {ecoProcess.title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {ecoProcess.subtitle}
          </p>
        </div>
      </section>

      {/* Interactive FermentationTimeline (01 / 30 / 60 / 90 Ngày) */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-14 sm:px-8 lg:py-18">
        <FermentationTimeline stages={ecoProcess.stages} initialIndex={0} />
      </section>

      {/* Quality Checkpoints */}
      <section className="bg-[var(--color-bg-subtle)] py-14 lg:py-18">
        <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 sm:px-8">
          <SectionHeading
            title="Kiểm soát chất lượng xuyên suốt 90 ngày"
            subtitle="Đảm bảo mỗi lô thành phẩm đều đạt chuẩn an toàn sinh học và độ sạch đồng nhất."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {ecoProcess.qualityChecks.map((check, idx) => (
              <article
                key={check.title}
                className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-brand-yellow-soft)] text-sm font-extrabold text-[var(--color-brand-green)]">
                  0{idx + 1}
                </span>
                <h2 className="mt-4 text-lg font-bold text-[var(--color-brand-brown)]">
                  {check.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                  {check.description}
                </p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {certBadges.map((cert) => (
              <Link
                key={cert.id}
                href={cert.href}
                className="rounded-full border border-[var(--color-brand-green-light)] bg-white px-4 py-2 text-xs font-extrabold text-[var(--color-brand-brown)] transition hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] sm:text-sm"
              >
                {cert.shortName} • {cert.fullName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products + Next Step */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Sản phẩm từ quy trình lên men 90 ngày"
          subtitle="Khám phá những sản phẩm đang có tại FUWA3E."
        />
        {products.length > 0 && <ProductGrid products={products.slice(0, 3)} />}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href={ROUTES.ECO_ENZYME_ORIGIN}>
            <FuwaButton variant="outline-green" size="md">
              TÌM HIỂU CƠ CHẾ ENZYME
            </FuwaButton>
          </Link>
          <Link href={ROUTES.PRODUCTS}>
            <FuwaButton variant="primary" size="md">
              MUA NGAY SẢN PHẨM FUWA3E
            </FuwaButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
