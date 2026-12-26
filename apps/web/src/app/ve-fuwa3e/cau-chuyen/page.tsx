import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FuwaButton, SectionHeading, SubNavBar } from '@taxonomy/ui';
import { BRAND_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/cau-chuyen', {
    title: 'Câu chuyện thương hiệu',
    description:
      'Hành trình tái sinh vỏ dứa Thanh Hóa thành chế phẩm sinh học Eco-Enzyme FUWA3E — Enzyme, Ecosystem, Earth.',
  });
}

export default async function AboutStoryPage() {
  const { story } = await getAboutContent();

  return (
    <div className="w-full">
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="cau-chuyen"
        tone="subtle"
      />

      {/* Hero */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-14 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              {story.eyebrow}
            </p>
            <h1 className="text-[clamp(32px,4.5vw,56px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
              {story.title}
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
              {story.subtitle}
            </p>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={story.heroImageUrl}
              alt={story.title}
              className="aspect-[16/7] w-full rounded-[var(--radius-lg)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* CEO / Founder Message */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-subtle)] p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={story.ceoMessage.portraitUrl}
              alt={story.ceoMessage.heading}
              className="aspect-[4/5] w-full rounded-[var(--radius-lg)] object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              {story.ceoMessage.eyebrow}
            </p>
            <h2 className="text-2xl leading-tight font-bold text-[var(--color-brand-brown)] sm:text-4xl">
              {story.ceoMessage.heading}
            </h2>
            <blockquote className="rounded-[var(--radius-lg)] border-l-4 border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow-soft)]/70 p-5 text-base leading-relaxed font-semibold text-[var(--color-brand-brown)] italic sm:text-lg">
              “{story.ceoMessage.quote}”
            </blockquote>
            {story.ceoMessage.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-[var(--color-text-body)]"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <p className="font-bold text-[var(--color-brand-brown)]">
                {story.ceoMessage.author}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {story.ceoMessage.role}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pineapple Peel Journey */}
      <section className="bg-[var(--color-bg-subtle)] py-16 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-4 sm:px-8">
          <SectionHeading
            title="Hành trình tái sinh từ vỏ dứa"
            subtitle="Ba chặng chuyển hóa giúp phụ phẩm nông nghiệp trở thành chế phẩm làm sạch an lành."
          />

          <div className="grid gap-8 lg:grid-cols-3">
            {story.journeyStages.map((stage) => (
              <article
                key={stage.step}
                className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] shadow-xs"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--color-brand-yellow-soft)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stage.imageUrl}
                    alt={stage.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
                    CHẶNG {stage.step}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--color-brand-brown)]">
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href={ROUTES.ABOUT_MISSION}>
              <FuwaButton variant="solid-green" size="md">
                TẦM NHÌN &amp; SỨ MỆNH
              </FuwaButton>
            </Link>
            <Link href={ROUTES.ECO_ENZYME_PROCESS}>
              <FuwaButton variant="outline-green" size="md">
                XEM QUY TRÌNH LÊN MEN 90 NGÀY
              </FuwaButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
