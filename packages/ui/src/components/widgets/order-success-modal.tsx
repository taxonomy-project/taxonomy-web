'use client';

import { cn } from '../../utils';

export interface OrderSuccessModalProps {
  open: boolean;
  presentation?: 'modal' | 'inline';
  title?: string;
  subtitle?: string;
  orderCode?: string;
  ctaLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  className?: string;
}

export function OrderSuccessModal({
  open,
  presentation = 'modal',
  title = 'ĐẶT HÀNG THÀNH CÔNG',
  subtitle = 'Chân thành cảm ơn quý khách đã đồng hành cùng FUWA3E',
  orderCode,
  ctaLabel = 'Quay về trang chủ',
  onAction,
  onClose,
  className,
}: OrderSuccessModalProps) {
  if (presentation === 'modal' && !open) return null;

  const content = (
    <div
      role="dialog"
      aria-modal={presentation === 'modal' ? 'true' : undefined}
      aria-label={title}
      className={cn(
        'flex w-full max-w-[760px] flex-col items-center gap-5 rounded-[var(--radius-xl)] bg-[var(--color-bg-page)] px-6 py-10 text-center sm:px-12 sm:py-12',
        className,
      )}
      style={{ boxShadow: 'var(--shadow-popover)' }}
    >
      <h2 className="text-2xl font-extrabold tracking-tight text-[var(--color-brand-green)] uppercase sm:text-4xl">
        {title}
      </h2>

      {/* Green Circle Checkmark */}
      <div
        aria-hidden="true"
        className="flex h-28 w-28 items-center justify-center rounded-full border-[6px] border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]"
      >
        <svg
          width="54"
          height="54"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>

      <p className="max-w-lg text-base font-medium text-[var(--color-text-body)] sm:text-xl">
        {subtitle}
      </p>

      {orderCode && (
        <p className="rounded-full bg-[var(--color-brand-yellow-soft)] px-4 py-1.5 text-sm font-bold text-[var(--color-brand-brown)]">
          Mã đơn hàng: {orderCode}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onAction ?? onClose}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-brand-green)] px-8 text-base font-bold text-white transition hover:bg-[var(--color-brand-green-hover)]"
        >
          {ctaLabel}
        </button>
        {presentation === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border-subtle)] bg-white px-6 text-sm font-semibold text-[var(--color-text-body)] transition hover:bg-[var(--color-bg-subtle)]"
          >
            Đóng
          </button>
        )}
      </div>
    </div>
  );

  if (presentation === 'inline') return content;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-overlay)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      {content}
    </div>
  );
}
