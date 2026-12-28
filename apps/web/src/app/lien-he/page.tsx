import type { Metadata } from 'next';
import { SectionHeading, SubNavBar } from '@taxonomy/ui';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import { getContactInfo } from '@/data/repositories/content';
import { SUPPORT_SUB_NAV_ITEMS } from '@/data/support';
import {
  ContactFormClient,
  SupportPromoBanner,
} from '@/features/support/contact-form-client';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/lien-he', {
    title: 'Liên hệ với chúng tôi',
    description:
      'Gửi câu hỏi tư vấn sản phẩm Eco-Enzyme, tra cứu trạm Refill hoặc liên hệ hợp tác cùng Công ty TNHH FUWA Biotech.',
  });
}

export default function ContactPage() {
  const contact = getContactInfo();

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={SUPPORT_SUB_NAV_ITEMS}
        activeKey="lien-he"
        tone="muted"
      />

      <section className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-12 lg:py-16">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Form matching contact.webp */}
          <div className="space-y-7">
            <SectionHeading
              as="h1"
              variant="accent-bar"
              title="LIÊN HỆ VỚI CHÚNG TÔI"
            />
            <ContactFormClient />
          </div>

          {/* Right: Company Info & Offices matching contact.webp */}
          <aside className="space-y-8 pt-2">
            <div className="space-y-5">
              <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] uppercase sm:text-4xl">
                CÔNG TY TNHH
                <br />
                FUWA BIOTECH
              </h2>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
                {contact.offices.map((office) => (
                  <li key={office.label}>
                    <strong className="font-bold text-[var(--color-brand-brown)]">
                      {office.label}:
                    </strong>{' '}
                    {office.address}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-[var(--color-border-subtle)] pt-6">
              <h3 className="text-sm font-extrabold tracking-wide text-[var(--color-brand-green)] uppercase">
                TƯ VẤN, HỖ TRỢ KHÁCH HÀNG:
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--color-text-body)] sm:text-[15px]">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-brown)]">
                    Điện thoại:
                  </strong>{' '}
                  <a
                    href={contact.hotlineHref}
                    className="font-semibold text-[var(--color-brand-green)] hover:underline"
                  >
                    {contact.hotline} (Hotline)
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-brown)]">
                    Fanpage:
                  </strong>{' '}
                  <a
                    href={contact.fanpage}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--color-brand-green)] underline"
                  >
                    {contact.fanpage}
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-brown)]">
                    Email:
                  </strong>{' '}
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-semibold text-[var(--color-brand-brown)] hover:text-[var(--color-brand-green)] hover:underline"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <SupportPromoBanner />
    </div>
  );
}
