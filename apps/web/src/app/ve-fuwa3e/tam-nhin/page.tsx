import type { Metadata } from 'next';
import { Breadcrumb, SubNavBar } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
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
    <div className="w-full bg-[var(--color-bg-surface)]">
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="tam-nhin"
        tone="subtle"
      />

      {/* Top Breadcrumb + Centered Title + Yellow FRUIT WARRIOR */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-8 lg:py-12">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', href: ROUTES.HOME },
            { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
            { label: 'Thương hiệu' },
            { label: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi' },
          ]}
        />

        <div className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-base font-extrabold text-[var(--color-brand-green)] sm:text-xl">
            {mission.eyebrow}
          </p>
          <h1 className="text-[clamp(40px,7vw,84px)] leading-none font-black tracking-tight text-[var(--color-brand-yellow)] uppercase">
            {mission.heroLabel}
          </h1>
          <p className="pt-2 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
            {mission.subtitle}
          </p>
        </div>

        {/* 2 Cards: FUWA = Fruit Warrior & 3E = Enzyme - Ecosystem - Earth */}
        <div className="grid gap-6 md:grid-cols-2">
          {mission.introCards.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-subtle)]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-2 p-6">
                <h2 className="text-xl font-extrabold text-[var(--color-brand-green)] sm:text-2xl">
                  {card.title}
                </h2>
                {card.subtitle && (
                  <p className="text-sm font-bold text-[var(--color-brand-brown)]">
                    {card.subtitle}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  {card.body}
                </p>
                {card.bullets.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--color-text-body)]">
                    {card.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3 Full-Width Stacked Photo Banners: TẦM NHÌN / SỨ MỆNH / GIÁ TRỊ CỐT LÕI */}
      <section id="cam-ket" className="w-full scroll-mt-24">
        {mission.bannerPillars.map((pillar) => {
          const isRight = pillar.align === 'right';
          return (
            <div
              key={pillar.id}
              className="relative flex min-h-[280px] w-full items-center overflow-hidden sm:min-h-[340px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pillar.imageUrl}
                alt={pillar.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className={
                  isRight
                    ? 'absolute inset-0 bg-gradient-to-l from-[var(--color-brand-yellow-soft)]/95 via-[var(--color-brand-yellow-soft)]/70 to-transparent'
                    : 'absolute inset-0 bg-gradient-to-r from-[var(--color-brand-yellow-soft)]/95 via-[var(--color-brand-yellow-soft)]/70 to-transparent'
                }
              />
              <div
                className={`relative z-10 mx-auto flex w-full max-w-[var(--container-max)] px-[var(--container-pad)] py-12 ${
                  isRight ? 'justify-end text-right' : 'justify-start text-left'
                }`}
              >
                <div className="max-w-md space-y-3">
                  <h2 className="text-3xl font-extrabold text-[var(--color-brand-green)] uppercase sm:text-4xl">
                    {pillar.title}
                  </h2>
                  {pillar.description && (
                    <p className="text-sm leading-relaxed font-medium text-[var(--color-brand-brown)] sm:text-base">
                      {pillar.description}
                    </p>
                  )}
                  {pillar.bullets.length > 0 && (
                    <ul className="list-disc space-y-1.5 pl-5 text-left text-sm font-medium text-[var(--color-brand-brown)] sm:text-base">
                      {pillar.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
