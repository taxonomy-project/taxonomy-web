import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SubNavBar } from '@taxonomy/ui';
import { CERT_AWARD_TOP_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { AnchorSubNav } from '@/features/about/anchor-sub-nav';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/chung-nhan', {
    title: 'Chứng nhận chất lượng & an toàn',
    description:
      '5 chứng nhận kiểm định uy tín của FUWA3E: Hàng Việt Nam Chất Lượng Cao, The Vegan Society, OCOP, HACCP Codex 2020 và ISO 9001:2015.',
  });
}

export default async function AboutCertificationsPage() {
  const { certifications } = await getAboutContent();
  const anchorItems = certifications.items.map((item) => ({
    key: item.id,
    label: item.anchorLabel,
  }));

  return (
    <div className="w-full">
      <SubNavBar
        items={CERT_AWARD_TOP_NAV_ITEMS}
        activeKey="chung-nhan"
        tone="subtle"
      />

      {/* Hero */}
      <section className="bg-[var(--color-bg-page)] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-center sm:px-8">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
            {certifications.eyebrow}
          </p>
          <h1 className="text-[clamp(30px,4vw,52px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
            {certifications.title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {certifications.subtitle}
          </p>
        </div>
      </section>

      {/* Yellow-soft Anchor SubNavBar */}
      <AnchorSubNav items={anchorItems} tone="yellow-soft" />

      {/* 5 Certification Sections */}
      <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-4 py-14 sm:px-8 lg:py-20">
        {certifications.items.map((cert, idx) => (
          <section
            key={cert.id}
            id={cert.id}
            className="scroll-mt-36 grid items-center gap-8 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs sm:p-10 lg:grid-cols-2 lg:gap-12"
          >
            <div className={idx % 2 === 1 ? 'lg:order-2' : undefined}>
              <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-brand-yellow-soft)]/60 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.imageUrl}
                  alt={cert.name}
                  className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[var(--color-brand-green)] px-3.5 py-1 text-xs font-extrabold text-white">
                  CHỨNG NHẬN 0{idx + 1}
                </span>
                <span className="rounded-full bg-[var(--color-brand-yellow-soft)] px-3.5 py-1 text-xs font-bold text-[var(--color-brand-brown)]">
                  {cert.year}
                </span>
              </div>

              <h2 className="text-2xl leading-snug font-bold text-[var(--color-brand-brown)] sm:text-3xl">
                {cert.name}
              </h2>
              <p className="text-sm font-semibold text-[var(--color-brand-green)]">
                Đơn vị cấp: {cert.issuer}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-text-body)]">
                {cert.summary}
              </p>

              <ul className="space-y-2 pt-1 text-sm text-[var(--color-text-strong)] sm:text-base">
                {cert.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-xs font-extrabold text-[var(--color-brand-green)]"
                    >
                      ✓
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href={ROUTES.ABOUT_AWARDS}>
            <FuwaButton variant="solid-green" size="md">
              XEM 9 GIẢI THƯỞNG TIÊU BIỂU
            </FuwaButton>
          </Link>
          <Link href={ROUTES.PRODUCTS}>
            <FuwaButton variant="primary" size="md">
              KHÁM PHÁ SẢN PHẨM ĐẠT CHUẨN
            </FuwaButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
