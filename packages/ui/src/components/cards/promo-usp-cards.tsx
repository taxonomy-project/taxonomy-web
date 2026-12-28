import { cn } from '../../utils';

export interface UspBadgeCardProps {
  label: string;
  detail?: string;
  className?: string;
}

export function UspBadgeCard({ label, detail, className }: UspBadgeCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--color-brand-green-light)] bg-white p-4 text-center transition hover:bg-[var(--color-brand-green-tint)]',
        className,
      )}
    >
      <span className="text-sm font-semibold text-[var(--color-text-strong)] sm:text-base">
        {label}
      </span>
      {detail && (
        <span className="mt-1 text-xs text-[var(--color-text-secondary)]">
          {detail}
        </span>
      )}
    </div>
  );
}

export interface PromoCouponBannerProps {
  eyebrow: string;
  highlight: string;
  caption?: string;
  tone?: 'green' | 'yellow';
  className?: string;
}

export function PromoCouponBanner({
  eyebrow,
  highlight,
  caption,
  tone = 'green',
  className,
}: PromoCouponBannerProps) {
  return (
    <div
      className={cn(
        'relative flex w-full min-w-0 min-h-[180px] [overflow-wrap:anywhere] flex-col items-center justify-center overflow-hidden rounded-[var(--radius-xl)] px-6 py-8 text-center text-white sm:min-h-[210px]',
        className,
      )}
      style={{
        backgroundImage:
          tone === 'yellow'
            ? 'linear-gradient(120deg, var(--color-brand-brown), var(--color-brand-yellow))'
            : 'var(--gradient-cta-promo)',
      }}
    >
      {/* Decorative coupon notches */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-4 h-8 w-8 -translate-y-1/2 rounded-full bg-[var(--color-bg-page)]"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -right-4 h-8 w-8 -translate-y-1/2 rounded-full bg-[var(--color-bg-page)]"
      />

      <p className="text-sm font-bold tracking-wider text-white/95 uppercase sm:text-lg">
        {eyebrow}
      </p>
      <p className="mt-1 text-4xl font-extrabold tracking-tight sm:text-6xl">
        {highlight}
      </p>
      {caption && (
        <p className="mt-2 rounded-full bg-[var(--color-brand-brown)]/15 px-4 py-1 text-xs font-semibold text-white sm:text-sm">
          {caption}
        </p>
      )}
    </div>
  );
}
