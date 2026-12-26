import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SectionHeading, SubNavBar } from '@taxonomy/ui';
import { ECO_ENZYME_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ProductGrid } from '@/features/catalog/product-grid';
import { listProducts } from '@/data/repositories/commerce';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/eco-enzyme/khoi-nguon', {
    title: 'Cách thức hoạt động của Eco-Enzymes',
    description:
      'Tìm hiểu cơ chế làm sạch sinh học của 4 nhóm enzyme tự nhiên (Amylases, Proteases, Lipases, Pectinases) và chất hoạt động bề mặt gốc thực vật.',
  });
}

export default async function EcoEnzymeOriginPage() {
  const { ecoOrigin, certBadges } = await getAboutContent();
  const products = await listProducts();

  return (
    <div className="w-full">
      <SubNavBar
        items={ECO_ENZYME_SUB_NAV_ITEMS}
        activeKey="khoi-nguon"
        tone="subtle"
      />

      {/* Hero */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-14 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              {ecoOrigin.eyebrow}
            </p>
            <h1 className="text-[clamp(30px,4.2vw,52px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
              {ecoOrigin.title}
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
              {ecoOrigin.subtitle}
            </p>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ecoOrigin.heroImageUrl}
              alt={ecoOrigin.title}
              className="aspect-[16/7] w-full rounded-[var(--radius-lg)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4 Mechanism Steps */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Cơ chế làm sạch 4 bước của Eco-Enzyme"
          subtitle="Phân giải vết bẩn thông minh thay vì ăn mòn bề mặt và da tay."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ecoOrigin.mechanismSteps.map((item) => (
            <article
              id={item.step === '04' ? 'phan-huy-sinh-hoc' : undefined}
              key={item.step}
              className="scroll-mt-28 flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-brand-green)] text-base font-extrabold text-white">
                {item.step}
              </span>
              <h2 className="text-lg font-bold text-[var(--color-brand-brown)]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4 Enzyme Groups */}
      <section className="bg-[var(--color-brand-green-tint)] py-16 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 sm:px-8">
          <SectionHeading
            title="4 Nhóm Enzyme chủ lực trong dịch chiết vỏ dứa"
            subtitle="Mỗi nhóm enzyme chuyên trách xử lý một dạng vết bẩn hữu cơ đặc thù."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecoOrigin.enzymeTypes.map((enzyme) => (
              <article
                key={enzyme.name}
                className="flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-brand-green-light)] bg-[var(--color-bg-surface)] p-6"
              >
                <span className="text-xs font-extrabold tracking-wider text-[var(--color-brand-green)] uppercase">
                  {enzyme.target}
                </span>
                <h3 className="text-2xl font-extrabold text-[var(--color-brand-brown)]">
                  {enzyme.name}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  {enzyme.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Surfactant Synergy Comparison */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title={ecoOrigin.surfactantSynergy.title}
          subtitle={ecoOrigin.surfactantSynergy.description}
        />

        <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-brown)]">
                <th className="p-4 font-extrabold sm:p-5">Tiêu chí</th>
                <th className="p-4 font-extrabold text-[var(--color-brand-green)] sm:p-5">
                  FUWA3E Eco-Enzyme
                </th>
                <th className="p-4 font-bold text-[var(--color-text-secondary)] sm:p-5">
                  Chất tẩy rửa hóa học mạnh
                </th>
              </tr>
            </thead>
            <tbody>
              {ecoOrigin.surfactantSynergy.comparisons.map((row) => (
                <tr
                  key={row.criterion}
                  className="border-t border-[var(--color-border-subtle)]"
                >
                  <td className="p-4 font-bold text-[var(--color-brand-brown)] sm:p-5">
                    {row.criterion}
                  </td>
                  <td className="p-4 font-medium text-[var(--color-brand-green)] sm:p-5">
                    {row.fuwa}
                  </td>
                  <td className="p-4 text-[var(--color-text-body)] sm:p-5">
                    {row.chemical}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-12">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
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

      {/* Products + Next Step CTA */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Trải nghiệm sức mạnh Eco-Enzyme"
          subtitle="Khám phá các sản phẩm ứng dụng công nghệ Eco-Enzyme lên men 90 ngày."
        />
        {products.length > 0 && <ProductGrid products={products.slice(0, 3)} />}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href={ROUTES.ECO_ENZYME_PROCESS}>
            <FuwaButton variant="solid-green" size="md">
              XEM QUY TRÌNH LÊN MEN 90 NGÀY
            </FuwaButton>
          </Link>
          <Link href={ROUTES.PRODUCTS_ALL}>
            <FuwaButton variant="outline-green" size="md">
              XEM TẤT CẢ SẢN PHẨM
            </FuwaButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
