import type { Metadata } from 'next';
import { Breadcrumb, SubNavBar } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { CERT_AWARD_TOP_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { AnchorSubNav } from '@/features/about/anchor-sub-nav';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/giai-thuong', {
    title: 'Chứng nhận và Giải thưởng — Giải thưởng',
    description:
      '9 giải thưởng và vinh danh tiêu biểu của FUWA3E từ 2020 đến 2024 về khởi nghiệp xanh, kinh tế tuần hoàn và hành động vì cộng đồng.',
  });
}

export default async function AboutAwardsPage() {
  const { awards } = await getAboutContent();
  const anchorItems = awards.items.map((item) => ({
    key: item.id,
    label: item.anchorLabel,
  }));

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      <SubNavBar
        items={CERT_AWARD_TOP_NAV_ITEMS}
        activeKey="giai-thuong"
        tone="subtle"
      />

      {/* 1. Banner Header matching awards.webp */}
      <section className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-[var(--color-bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={awards.heroImageUrl}
          alt="Chứng nhận và Giải thưởng FUWA3E"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/25" />
        <div className="absolute top-3 left-0 right-0 mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <Breadcrumb
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
              { label: 'Chứng nhận & Giải thưởng' },
              { label: 'Giải thưởng' },
            ]}
          />
        </div>
        <h1 className="relative z-10 px-4 pt-6 text-center text-3xl font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
          Chứng nhận và Giải thưởng
        </h1>
      </section>

      {/* 2. Intro + 9 Award Logos (5 top + 4 bottom) */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)] sm:text-3xl">
            {awards.title}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
            {awards.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-6">
          {awards.items.map((award) => (
            <a
              key={award.id}
              href={`#${award.id}`}
              className="group flex w-36 flex-col items-center gap-2 text-center transition hover:-translate-y-1 sm:w-44"
            >
              <div className="flex h-16 w-full items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={award.imageUrl}
                  alt={award.title}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <span className="text-[10px] font-bold tracking-wide text-[var(--color-brand-green)] uppercase">
                {award.shortLabel}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Scrollable Yellow-Soft Anchor Bar */}
      <AnchorSubNav items={anchorItems} tone="yellow-soft" />

      {/* 4. 9 Award Detail Sections (Left Copy + Right Soft-Yellow Logo Card) */}
      <div className="mx-auto max-w-[var(--container-max)] divide-y divide-[var(--color-border-subtle)] px-[var(--container-pad)] py-6 lg:py-10">
        {awards.items.map((award) => (
          <section
            key={award.id}
            id={award.id}
            className="grid scroll-mt-36 items-center gap-8 py-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14"
          >
            <div className="space-y-3">
              <h2 className="text-2xl leading-snug font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
                {award.title}
              </h2>
              <p className="text-xs font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
                {award.subtitle}
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                {award.description}
              </p>
              <a
                href={`#${award.id}`}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-extrabold tracking-wide text-[var(--color-brand-brown)] underline underline-offset-4 hover:text-[var(--color-brand-green)]"
              >
                XEM GIẤY CHỨNG NHẬN →
              </a>
            </div>

            <div className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)]/70 p-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={award.imageUrl}
                alt={award.title}
                className="max-h-40 w-auto object-contain"
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
