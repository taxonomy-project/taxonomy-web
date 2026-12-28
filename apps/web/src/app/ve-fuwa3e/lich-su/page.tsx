import type { Metadata } from 'next';
import { Breadcrumb, SubNavBar } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { BRAND_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/lich-su', {
    title: 'Lịch sử phát triển',
    description:
      'Những cột mốc đáng nhớ của FUWA3E từ năm 2016 đến 2026 trên hành trình kiến tạo giải pháp làm sạch sinh học từ vỏ dứa.',
  });
}

function PineappleMarker({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const outer = size === 'sm' ? 'h-12 w-12' : 'h-16 w-16';
  const imgSize = size === 'sm' ? 'h-7' : 'h-10';
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex ${outer} items-center justify-center rounded-full bg-[var(--color-bg-surface)]`}
    >
      <svg
        viewBox="0 0 64 64"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke="var(--color-brand-yellow)"
          strokeWidth="3"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/about/pineapple-icon.webp"
        alt=""
        className={`${imgSize} w-auto object-contain`}
      />
    </span>
  );
}

export default async function AboutHistoryPage() {
  const { history } = await getAboutContent();
  const total = history.milestones.length;

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="lich-su"
        tone="subtle"
      />

      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] pt-6 pb-16 lg:pt-8 lg:pb-24">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', href: ROUTES.HOME },
            { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
            { label: 'Thương hiệu' },
            { label: 'Lịch sử phát triển' },
          ]}
        />

        {/* Centered Header matching Figma */}
        <header className="mt-6 mb-8 space-y-1 text-center lg:mb-12">
          <p className="text-lg font-extrabold text-[var(--color-brand-green)] sm:text-2xl lg:text-[28px]">
            {history.eyebrow}
          </p>
          <h1 className="text-[clamp(52px,7vw,92px)] leading-none font-black tracking-tight text-[var(--color-brand-yellow)]">
            {history.title}
          </h1>
        </header>

        {/* Curved S-Wave Dotted Timeline with Pineapple Markers (2026 -> 2016) */}
        <section
          aria-label="Dòng thời gian phát triển FUWA3E"
          className="mx-auto max-w-[1160px]"
        >
          {history.milestones.map((milestone, idx) => {
            const imageOnLeft = idx % 2 === 0;
            const isFirst = idx === 0;
            const isLast = idx === total - 1;
            const isLogo = milestone.imageUrl.includes('logo-vertical');

            // Smooth C1-continuous sine-like wave segment per row:
            // Even rows peak left (x=46 of 180 -> 25.56%), odd rows peak right (x=134 -> 74.44%).
            // Outgoing tangent at bottom (90, 340) exactly matches incoming tangent at top (90, 0).
            const wavePath = imageOnLeft
              ? isFirst
                ? 'M 118,0 C 82,56 46,110 46,170 C 46,230 66,284 90,340'
                : isLast
                  ? 'M 90,0 C 66,56 46,110 46,170 C 46,230 74,284 106,340'
                  : 'M 90,0 C 66,56 46,110 46,170 C 46,230 66,284 90,340'
              : isLast
                ? 'M 90,0 C 114,56 134,110 134,170 C 134,230 110,284 82,340'
                : 'M 90,0 C 114,56 134,110 134,170 C 134,230 114,284 90,340';

            return (
              <article
                key={milestone.year}
                className="relative grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-[1fr_140px_1fr] md:gap-0 md:py-0 lg:grid-cols-[1fr_180px_1fr]"
              >
                {/* Photo / Logo Column */}
                <div
                  className={
                    imageOnLeft
                      ? 'md:order-1 md:py-10 md:pr-4 lg:py-12 lg:pr-6'
                      : 'md:order-3 md:py-10 md:pl-4 lg:py-12 lg:pl-6'
                  }
                >
                  {isLogo ? (
                    <div className="flex aspect-[16/10] items-center justify-center bg-[var(--color-bg-surface)] px-6 py-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={milestone.imageUrl}
                        alt={`${milestone.year} — ${milestone.title}`}
                        className="max-h-56 w-auto object-contain sm:max-h-64 lg:max-h-72"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[var(--color-bg-subtle)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={milestone.imageUrl}
                        alt={`${milestone.year} — ${milestone.title}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Desktop Center S-Curve Dashed Line + Pineapple Marker */}
                <div
                  aria-hidden="true"
                  className="relative hidden h-full min-h-[290px] self-stretch md:order-2 md:block lg:min-h-[330px]"
                >
                  <svg
                    viewBox="0 0 180 340"
                    preserveAspectRatio="none"
                    className="block h-full w-full overflow-visible"
                    fill="none"
                  >
                    <path
                      d={wavePath}
                      stroke="var(--color-brand-brown)"
                      strokeOpacity="0.72"
                      strokeWidth="3"
                      strokeDasharray="6 9"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div
                    className={`absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 ${
                      imageOnLeft ? 'left-[25.56%]' : 'left-[74.44%]'
                    }`}
                  >
                    <PineappleMarker size="md" />
                  </div>
                </div>

                {/* Year + Copy Column */}
                <div
                  className={`space-y-2.5 ${
                    imageOnLeft
                      ? 'md:order-3 md:py-10 md:pl-4 lg:py-12 lg:pl-6'
                      : 'md:order-1 md:py-10 md:pr-4 lg:py-12 lg:pr-6'
                  }`}
                >
                  <div className="flex items-center gap-3 md:block">
                    <span className="md:hidden">
                      <PineappleMarker size="sm" />
                    </span>
                    <p className="text-4xl leading-none font-extrabold text-[var(--color-brand-green)] italic tabular-nums sm:text-5xl lg:text-[54px]">
                      {milestone.year}
                    </p>
                  </div>
                  <h2 className="text-base leading-snug font-extrabold text-[var(--color-brand-brown)] sm:text-[17px]">
                    {milestone.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                    {milestone.description}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
