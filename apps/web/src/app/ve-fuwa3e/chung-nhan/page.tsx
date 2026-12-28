import type { Metadata } from 'next';
import { Breadcrumb, SubNavBar } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { CERT_AWARD_TOP_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { AnchorSubNav } from '@/features/about/anchor-sub-nav';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/chung-nhan', {
    title: 'Chứng nhận và Giải thưởng — Chứng nhận',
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
    <div className="w-full bg-[var(--color-bg-surface)]">
      <SubNavBar
        items={CERT_AWARD_TOP_NAV_ITEMS}
        activeKey="chung-nhan"
        tone="subtle"
      />

      {/* 1. Banner Header matching certifications.webp */}
      <section className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-[var(--color-bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={certifications.heroImageUrl}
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
              { label: 'Chứng nhận' },
            ]}
          />
        </div>
        <h1 className="relative z-10 px-4 pt-6 text-center text-3xl font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
          Chứng nhận và Giải thưởng
        </h1>
      </section>

      {/* 2. Intro + 5-Logo Horizontal Strip */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)] sm:text-3xl">
            {certifications.title}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
            {certifications.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {certifications.items.map((cert) => (
            <a
              key={cert.id}
              href={`#${cert.id}`}
              className="group flex flex-col items-center gap-2.5 text-center transition hover:-translate-y-1"
            >
              <div className="flex h-24 w-full items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.imageUrl}
                  alt={cert.name}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <span className="text-[11px] font-bold tracking-wide text-[var(--color-brand-green)] uppercase">
                {cert.shortLabel}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Yellow-Soft Anchor SubNavBar */}
      <AnchorSubNav items={anchorItems} tone="yellow-soft" />

      {/* 4. 5 Certification Detail Rows (Left Copy + Right Soft-Yellow Logo Card) */}
      <div className="mx-auto max-w-[var(--container-max)] divide-y divide-[var(--color-border-subtle)] px-[var(--container-pad)] py-6 lg:py-10">
        {certifications.items.map((cert) => (
          <section
            key={cert.id}
            id={cert.id}
            className="grid scroll-mt-36 items-center gap-8 py-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14"
          >
            <div className="space-y-4">
              <h2 className="text-2xl leading-snug font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
                {cert.name}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                {cert.summary}
              </p>
              <a
                href={`#${cert.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[var(--color-brand-brown)] underline underline-offset-4 hover:text-[var(--color-brand-green)]"
              >
                XEM GIẤY CHỨNG NHẬN →
              </a>
            </div>

            <div className="flex aspect-[4/3] items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)]/70 p-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cert.imageUrl}
                alt={cert.name}
                className="max-h-56 w-auto object-contain"
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
