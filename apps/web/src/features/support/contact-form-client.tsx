'use client';

import { useState, type FormEvent } from 'react';
import {
  FuwaButton,
  fuwaButtonClasses,
  PillInput,
  PillTextarea,
} from '@taxonomy/ui';
import { TrackedLink } from '@/features/analytics/tracking';
import { contactFormSchema, submitContact } from '@/data/repositories/content';
import { ROUTES } from '@/lib/routes';

interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactFormClient() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    message: string;
    referenceId?: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = { fullName, phone, email, subject, message };
    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: ContactFormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactFormErrors | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const result = await submitContact(parsed.data);
      if (!result.ok) {
        setSubmitError(result.message);
        return;
      }
      setSubmitted({
        message: result.message,
        referenceId: result.referenceId,
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="space-y-4 rounded-[var(--radius-xl)] border-2 border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] p-6 sm:p-8"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-xl font-extrabold text-white">
          ✓
        </div>
        <h3 className="text-xl font-extrabold text-[var(--color-brand-brown)] sm:text-2xl">
          Gửi liên hệ thành công
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-strong)] sm:text-base">
          {submitted.message}
        </p>
        {submitted.referenceId && (
          <p className="text-xs font-bold text-[var(--color-brand-green)]">
            Mã tiếp nhận: {submitted.referenceId}
          </p>
        )}
        <div className="pt-2">
          <FuwaButton
            variant="outline-green"
            size="sm"
            onClick={() => setSubmitted(null)}
          >
            Gửi thêm yêu cầu khác
          </FuwaButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <PillInput
        id="contact-full-name"
        label="Tên của bạn *"
        placeholder="Nguyễn Văn A"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
        autoComplete="name"
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <PillInput
          id="contact-phone"
          label="Số điện thoại *"
          placeholder="0912345678"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
          autoComplete="tel"
          required
        />
        <PillInput
          id="contact-email"
          label="Email *"
          placeholder="ban@example.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
          required
        />
      </div>

      <PillInput
        id="contact-subject"
        label="Địa chỉ / Chủ đề quan tâm"
        placeholder="Tư vấn sản phẩm, tìm trạm Refill, hợp tác đại lý..."
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        error={errors.subject}
      />

      <PillTextarea
        id="contact-message"
        label="Nội dung liên hệ *"
        placeholder="Nhập câu hỏi hoặc yêu cầu của bạn để đội ngũ FUWA3E hỗ trợ chi tiết..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        error={errors.message}
        required
      />

      {submitError && (
        <p
          role="alert"
          className="rounded-[var(--radius-md)] bg-[var(--color-sale)]/10 px-4 py-3 text-sm font-semibold text-[var(--color-sale)]"
        >
          {submitError}
        </p>
      )}

      <div className="pt-2">
        <FuwaButton
          type="submit"
          variant="solid-green"
          size="lg"
          disabled={submitting}
        >
          {submitting ? 'ĐANG GỬI...' : 'LIÊN HỆ'}
        </FuwaButton>
      </div>
    </form>
  );
}

export function SupportPromoBanner() {
  return (
    <section className="mx-auto max-w-[var(--container-max)] px-4 pb-16 sm:px-8 lg:pb-20">
      <div className="flex flex-col items-center justify-between gap-6 rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] px-6 py-10 text-center sm:px-12 lg:flex-row lg:text-left">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
            ƯU ĐÃI ĐỘC QUYỀN TRỰC TUYẾN
          </p>
          <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)] uppercase sm:text-3xl">
            Khám phá ưu đãi dành riêng cho bạn
          </h2>
          <p className="text-sm text-[var(--color-text-body)] sm:text-base">
            Nhập mã FUWA10 giảm 10% khi đặt hàng và tự động giảm thêm 15% khi
            mua từ 3 sản phẩm nhóm Vệ sinh hàng ngày.
          </p>
        </div>

        <TrackedLink
          ctaId="explore"
          href={ROUTES.SPECIAL_OFFERS}
          className={fuwaButtonClasses({
            variant: 'gradient-lg',
            size: 'lg',
            className: 'shrink-0',
          })}
          style={{ backgroundImage: 'var(--gradient-cta-promo)' }}
        >
          KHÁM PHÁ ƯU ĐÃI
        </TrackedLink>
      </div>
    </section>
  );
}
