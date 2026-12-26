import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SectionHeading, SubNavBar } from '@taxonomy/ui';
import { BRAND_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/tam-nhin', {
    title: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
    description:
      'Tầm nhìn, sứ mệnh và hệ giá trị cốt lõi 3E (Enzyme - Ecosystem - Earth) định hướng mọi sản phẩm sinh học của FUWA3E.',
  });
}

export default async function AboutMissionPage() {
  const { mission } = await getAboutContent();

  return (
    <div className="w-full">
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="tam-nhin"
        tone="subtle"
      />

      {/* Hero FRUIT WARRIOR */}
      <section className="bg-gradient-to-br from-[var(--color-brand-green)] to-[var(--color-brand-brown)] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase">
              {mission.eyebrow}
            </p>
            <p className="text-[clamp(40px,6vw,76px)] leading-none font-extrabold tracking-tight text-[var(--color-brand-yellow)]">
              {mission.heroLabel}
            </p>
            <h1 className="text-2xl font-bold text-white sm:text-4xl">
              {mission.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {mission.subtitle}
            </p>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-xl)] border-4 border-white/15 bg-white/10 p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mission.heroImageUrl}
              alt={mission.title}
              className="aspect-[16/10] w-full rounded-[var(--radius-lg)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3 Pillars: Tầm nhìn / Sứ mệnh / Giá trị cốt lõi */}
      <section
        id="cam-ket"
        className="scroll-mt-28 mx-auto max-w-[var(--container-max)] space-y-12 px-4 py-16 sm:px-8 lg:py-20"
      >
        <SectionHeading
          title="3 Trụ cột định hướng FUWA3E"
          subtitle="Kim chỉ nam cho từng công thức sản phẩm, quy trình sản xuất và dịch vụ khách hàng."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {mission.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between gap-5 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-7 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="space-y-4">
                <span className="inline-flex rounded-full bg-[var(--color-brand-yellow-soft)] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[var(--color-brand-green)] uppercase">
                  {pillar.badge}
                </span>
                <h2 className="text-xl leading-snug font-bold text-[var(--color-brand-brown)] sm:text-2xl">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                  {pillar.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-[var(--color-border-subtle)] pt-4 text-sm font-medium text-[var(--color-text-strong)]">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-extrabold text-[var(--color-brand-green)]"
                    >
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Triết lý 3E */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 sm:px-8">
          <SectionHeading
            title="Ý nghĩa triết lý 3E"
            subtitle="Ba yếu tố gắn kết hài hòa trong tên gọi FUWA3E."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {mission.threeE.map((item) => (
              <div
                key={item.code}
                className="rounded-[var(--radius-xl)] bg-[var(--color-bg-surface)] p-6 text-center shadow-xs"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-brand-green)] text-xl font-extrabold text-white">
                  {item.code}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[var(--color-brand-brown)]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href={ROUTES.ABOUT_HISTORY}>
              <FuwaButton variant="solid-green" size="md">
                XEM LỊCH SỬ PHÁT TRIỂN 2019 – 2026
              </FuwaButton>
            </Link>
            <Link href={ROUTES.ABOUT_CERTIFICATIONS}>
              <FuwaButton variant="outline-green" size="md">
                XEM 5 CHỨNG NHẬN CHẤT LƯỢNG
              </FuwaButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
