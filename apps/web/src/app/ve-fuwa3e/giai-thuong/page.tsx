import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SubNavBar } from '@taxonomy/ui';
import { CERT_AWARD_TOP_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { AnchorSubNav } from '@/features/about/anchor-sub-nav';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/giai-thuong', {
    title: 'Giải thưởng & Dấu ấn 2020 – 2024',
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
    <div className="w-full">
      <SubNavBar
        items={CERT_AWARD_TOP_NAV_ITEMS}
        activeKey="giai-thuong"
        tone="subtle"
      />

      {/* Hero */}
      <section className="bg-[var(--color-bg-page)] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-8">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
            {awards.eyebrow}
          </p>
          <h1 className="text-[clamp(30px,4vw,52px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
            {awards.title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {awards.subtitle}
          </p>
        </div>
      </section>

      {/* Scrollable Yellow-Soft Anchor Bar */}
      <AnchorSubNav items={anchorItems} tone="yellow-soft" />

      {/* 9 Award Sections */}
      <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 py-14 sm:px-8 lg:py-20">
        {awards.items.map((award, idx) => (
          <section
            key={award.id}
            id={award.id}
            className="scroll-mt-36 grid items-center gap-8 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
          >
            <div className={idx % 2 === 1 ? 'lg:order-2' : undefined}>
              <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={award.imageUrl}
                  alt={award.title}
                  className="aspect-[16/10] w-full rounded-[var(--radius-md)] object-cover"
                />
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[var(--color-brand-yellow)] px-3.5 py-1 text-xs font-extrabold text-[var(--color-brand-brown)] tabular-nums">
                  NĂM {award.year}
                </span>
                <span className="text-xs font-bold text-[var(--color-brand-green)] uppercase">
                  GIẢI THƯỞNG 0{idx + 1} / 09
                </span>
              </div>

              <h2 className="text-xl leading-snug font-bold text-[var(--color-brand-brown)] sm:text-2xl">
                {award.title}
              </h2>
              <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
                Đơn vị trao giải: {award.organization}
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                {award.description}
              </p>
              <div className="rounded-[var(--radius-md)] bg-[var(--color-brand-green-tint)] px-4 py-3 text-sm font-semibold text-[var(--color-brand-green)]">
                Tác động nổi bật: {award.impact}
              </div>
            </div>
          </section>
        ))}

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href={ROUTES.ABOUT_CERTIFICATIONS}>
            <FuwaButton variant="outline-green" size="md">
              XEM 5 CHỨNG NHẬN CHẤT LƯỢNG
            </FuwaButton>
          </Link>
          <Link href={ROUTES.ABOUT_STORY}>
            <FuwaButton variant="solid-green" size="md">
              QUAY LẠI CÂU CHUYỆN THƯƠNG HIỆU
            </FuwaButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
