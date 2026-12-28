import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fuwaButtonClasses, SectionHeading, SubNavBar } from '@taxonomy/ui';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { getPolicyBySlug } from '@/data/repositories/content';
import { SUPPORT_SUB_NAV_ITEMS } from '@/data/support';
import { SupportPromoBanner } from '@/features/support/contact-form-client';
import { FaqAccordion } from '@/features/support/faq-accordion';
import { POLICY_SLUGS, ROUTES } from '@/lib/routes';

interface PolicySlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POLICY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PolicySlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = await getPolicyBySlug(slug);
  if (!policy) {
    return { title: 'Không tìm thấy trang chính sách' };
  }
  return cmsMetadata('/chinh-sach/' + slug, {
    title: policy.title,
    description: policy.subtitle,
  });
}

export default async function PolicySlugPage({ params }: PolicySlugPageProps) {
  const { slug } = await params;
  const policy = await getPolicyBySlug(slug);

  if (!policy) {
    notFound();
  }

  return (
    <div className="w-full">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={SUPPORT_SUB_NAV_ITEMS}
        activeKey={policy.slug}
        tone="muted"
      />

      <section className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-8 lg:py-16">
        <div className="space-y-4 border-b border-[var(--color-border-subtle)] pb-8">
          <SectionHeading
            as="h1"
            variant="accent-bar"
            title={policy.title}
            subtitle={policy.subtitle}
          />
          <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
            Cập nhật lần cuối: {policy.updatedAt}
          </p>
        </div>

        {/* Prose Sections */}
        <div className="space-y-8">
          {policy.sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="space-y-3.5 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-[var(--color-brand-brown)] sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-[var(--color-text-strong)] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-xs font-extrabold text-[var(--color-brand-green)]"
                      >
                        ✓
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Interactive FAQ Accordion (when on /chinh-sach/hoi-dap) */}
        {policy.faqs && policy.faqs.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)]">
              Giải đáp chi tiết ({policy.faqs.length} câu hỏi)
            </h2>
            <FaqAccordion faqs={policy.faqs} />
          </div>
        )}

        {/* Direct support callout */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--color-brand-green-tint)] p-6">
          <div className="space-y-1">
            <p className="text-base font-bold text-[var(--color-brand-brown)]">
              Cần hỗ trợ thêm từ đội ngũ FUWA3E?
            </p>
            <p className="text-sm text-[var(--color-text-body)]">
              Gọi hotline 0326.891.257 hoặc gửi câu hỏi trực tiếp qua biểu mẫu
              liên hệ.
            </p>
          </div>
          <Link
            href={ROUTES.CONTACT}
            className={fuwaButtonClasses({
              variant: 'solid-green',
              size: 'sm',
            })}
          >
            ĐẾN TRANG LIÊN HỆ
          </Link>
        </div>
      </section>

      <SupportPromoBanner />
    </div>
  );
}
