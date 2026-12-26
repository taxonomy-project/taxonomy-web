import { cmsMetadata } from '@/lib/cms';
import type { Metadata } from 'next';
import { SectionHeading, SubNavBar } from '@taxonomy/ui';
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
    <div className="w-full">
      <SubNavBar
        items={SUPPORT_SUB_NAV_ITEMS}
        activeKey="lien-he"
        tone="muted"
      />

      <section className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left: Form */}
          <div className="space-y-8">
            <SectionHeading
              variant="accent-bar"
              title="LIÊN HỆ VỚI CHÚNG TÔI"
              subtitle="Điền thông tin bên dưới để nhận tư vấn nhanh về sản phẩm sinh học FUWA3E, đơn hàng hoặc hệ thống trạm Refill."
            />
            <ContactFormClient />
          </div>

          {/* Right: Company Info & Offices */}
          <aside className="space-y-6 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-6 sm:p-8">
            <div className="space-y-2 border-b border-[var(--color-border-subtle)] pb-5">
              <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
                THÔNG TIN CHÍNH THỨC
              </p>
              <h2 className="text-xl font-extrabold text-[var(--color-brand-brown)]">
                {contact.companyName}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {contact.businessLicense}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[var(--radius-md)] bg-white p-4">
                <p className="text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                  Hotline CSKH
                </p>
                <a
                  href={contact.hotlineHref}
                  className="mt-1 inline-block text-2xl font-extrabold text-[var(--color-brand-green)] hover:underline"
                >
                  {contact.hotline}
                </a>
                <p className="mt-1 text-xs text-[var(--color-text-body)]">
                  {contact.workingHours}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] bg-white p-4">
                <p className="text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                  Email hỗ trợ
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-block text-base font-bold text-[var(--color-brand-brown)] hover:text-[var(--color-brand-green)] hover:underline"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <h3 className="text-sm font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
                Hệ thống Nhà máy &amp; Văn phòng
              </h3>
              <ul className="space-y-3 text-sm">
                {contact.offices.map((office) => (
                  <li
                    key={office.label}
                    className="rounded-[var(--radius-md)] bg-white px-4 py-3"
                  >
                    <p className="font-bold text-[var(--color-brand-green)]">
                      {office.label}
                    </p>
                    <p className="mt-0.5 text-[var(--color-text-body)]">
                      {office.address}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <SupportPromoBanner />
    </div>
  );
}
