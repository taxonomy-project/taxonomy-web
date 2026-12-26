import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SubNavBar } from '@taxonomy/ui';
import { BRAND_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/lich-su', {
    title: 'Lịch sử phát triển 2019 – 2026',
    description:
      'Các cột mốc phát triển của Công ty TNHH FUWA Biotech từ xưởng lên men vỏ dứa đầu tiên năm 2019 đến hệ sinh thái 200+ trạm Refill.',
  });
}

export default async function AboutHistoryPage() {
  const { history } = await getAboutContent();

  return (
    <div className="w-full">
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="lich-su"
        tone="subtle"
      />

      {/* Header */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-14 lg:py-18">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-8">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
            {history.eyebrow}
          </p>
          <h1 className="text-[clamp(30px,4vw,52px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
            {history.title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {history.subtitle}
          </p>
        </div>
      </section>

      {/* Timeline 2019 -> 2026 */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-8 lg:py-20">
        <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-6 before:w-1 before:rounded-full before:bg-[var(--color-brand-green-light)] md:before:left-1/2 md:before:-translate-x-1/2">
          {history.milestones.map((milestone, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={milestone.year}
                className={`relative grid items-center gap-6 pl-16 md:grid-cols-2 md:gap-12 md:pl-0`}
              >
                {/* Node dot */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[var(--color-bg-page)] bg-[var(--color-brand-green)] text-xs font-extrabold text-white shadow-sm md:left-1/2 md:-translate-x-1/2"
                >
                  {idx + 1}
                </div>

                {/* Card */}
                <article
                  className={`rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs transition hover:border-[var(--color-brand-green)] hover:shadow-md ${
                    isLeft ? 'md:col-start-1' : 'md:col-start-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-3xl font-extrabold text-[var(--color-brand-yellow-hover)] tabular-nums">
                      {milestone.year}
                    </span>
                    <span className="rounded-full bg-[var(--color-brand-green-tint)] px-3 py-1 text-xs font-bold text-[var(--color-brand-green)]">
                      {milestone.highlight}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[var(--color-brand-brown)] sm:text-xl">
                    {milestone.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {milestone.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link href={ROUTES.ABOUT_CERTIFICATIONS}>
            <FuwaButton variant="solid-green" size="md">
              XEM CHỨNG NHẬN CHẤT LƯỢNG
            </FuwaButton>
          </Link>
          <Link href={ROUTES.ABOUT_AWARDS}>
            <FuwaButton variant="outline-green" size="md">
              XEM 9 GIẢI THƯỞNG TIÊU BIỂU
            </FuwaButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
