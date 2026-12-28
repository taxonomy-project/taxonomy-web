import type { Metadata } from 'next';
import { Breadcrumb, SubNavBar } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { BRAND_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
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
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={BRAND_SUB_NAV_ITEMS}
        activeKey="cau-chuyen"
        tone="subtle"
      />

      {/* 1. Full-bleed FUWA Bamboo Letter Banner + Breadcrumb */}
      <section className="relative w-full overflow-hidden bg-[var(--color-bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.heroImageUrl}
          alt="FUWA3E — Câu chuyện thương hiệu"
          className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[420px]"
        />
        <div className="absolute top-4 left-0 right-0 mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
              { label: 'Thương hiệu' },
              { label: 'Câu chuyện thương hiệu' },
            ]}
          />
        </div>
      </section>

      {/* 2. Centered Enzyme - Ecosystem - Earth + Giant Yellow FUWA3E */}
      <section className="py-10 text-center sm:py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-base font-extrabold text-[var(--color-brand-green)] sm:text-xl">
            {story.eyebrow}
          </p>
          <h1 className="mt-1 text-[clamp(52px,8vw,96px)] leading-none font-black tracking-tight text-[var(--color-brand-yellow)]">
            {story.title}
          </h1>
        </div>
      </section>

      {/* 3. Full-bleed 50/50 Split: Solid Green (Chiến binh / CEO Portrait / trái cây) + Soft-Yellow Letter */}
      <section className="grid w-full lg:grid-cols-[0.42fr_0.58fr]">
        {/* Left Solid Green Column */}
        <div className="flex flex-col items-center justify-center gap-6 bg-[var(--color-brand-green)] px-8 py-14 text-center text-white lg:py-20">
          <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Chiến binh
          </p>
          <div className="h-60 w-60 overflow-hidden rounded-full border-4 border-white/25 bg-[var(--color-brand-yellow-soft)] shadow-md sm:h-72 sm:w-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={story.ceoMessage.portraitUrl}
              alt={story.ceoMessage.heading}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            trái cây
          </p>
        </div>

        {/* Right Soft-Yellow CEO Letter */}
        <div className="bg-[var(--color-brand-yellow-soft)] px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-brand-brown)]/20 pb-4">
              <div>
                <h2 className="text-2xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
                  {story.ceoMessage.eyebrow}
                </h2>
                <p className="mt-2 text-sm font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
                  {story.ceoMessage.heading}
                </p>
              </div>
              <p className="text-right text-xs font-medium text-[var(--color-text-secondary)]">
                Tổng giám đốc Công ty
                <br />
                Fuwa Biotech
              </p>
            </div>

            <p className="text-sm leading-relaxed font-bold text-[var(--color-brand-brown)] sm:text-base">
              {story.ceoMessage.quote}
            </p>

            {story.ceoMessage.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}

            <p className="pt-1 text-sm font-bold text-[var(--color-brand-brown)]">
              {story.ceoMessage.closing}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Đãi "Rác" Tìm Vàng — Editorial + Aerial Factory Photo */}
      <section className="mx-auto max-w-4xl space-y-8 px-4 py-16 sm:px-8 lg:py-20">
        <div className="space-y-2 text-center">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase sm:text-sm">
            {story.editorialEyebrow}
          </p>
          <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-5xl">
            Hành trình tái sinh
            <br />
            từ vỏ dứa
          </h2>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
          {story.editorialTopParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={story.editorialFactoryImage}
            alt="Nhà máy lên men vỏ dứa FUWA Biotech tại Thanh Hóa"
            className="w-full object-cover"
          />
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
          {story.editorialBottomParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <p className="pt-2 text-right text-sm font-bold text-[var(--color-brand-brown)] italic sm:text-base">
          {story.editorialSignature}
        </p>
      </section>
    </div>
  );
}
