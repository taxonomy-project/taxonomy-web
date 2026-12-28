import { cn } from '../../utils';

export interface BlogCategoryCardProps {
  title: string;
  description: string;
  href?: string;
  imageUrl?: string;
  className?: string;
}

export function BlogCategoryCard({
  title,
  description,
  href = '#danh-muc',
  imageUrl,
  className,
}: BlogCategoryCardProps) {
  return (
    <a
      href={href}
      className={cn(
        'group relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-gradient-to-r from-[var(--color-brand-yellow-soft)] via-white to-[var(--color-brand-green-tint)] p-6 transition duration-300 hover:shadow-md sm:p-8',
        className,
      )}
    >
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-300 group-hover:scale-105 group-hover:opacity-35"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-transparent transition duration-300 group-hover:from-[var(--color-brand-yellow-soft)]/95"
      />
      <div className="relative z-10 max-w-md space-y-2.5">
        <h3 className="text-xl font-bold text-[var(--color-brand-brown)] sm:text-2xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
          {description}
        </p>
        <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[var(--color-brand-green)]">
          <span>Xem thêm</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </a>
  );
}

export interface NeedPosterCardProps {
  title: string;
  subtitle?: string;
  href?: string;
  imageUrl?: string;
  accent?: 'green' | 'yellow' | 'brown';
  className?: string;
}

const POSTER_BG = {
  green: 'from-[var(--color-brand-green)] to-[var(--color-brand-green-light)]',
  yellow:
    'from-[var(--color-brand-yellow-soft)] to-[var(--color-brand-yellow)]',
  brown: 'from-[var(--color-brand-brown)] to-[var(--color-text-body)]',
};

export function NeedPosterCard({
  title,
  subtitle,
  href = '#nhu-cau',
  imageUrl,
  accent = 'green',
  className,
}: NeedPosterCardProps) {
  return (
    <a
      href={href}
      className={cn(
        'group relative flex aspect-[2/3] w-full overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br p-6 text-white shadow-sm',
        POSTER_BG[accent],
        className,
      )}
    >
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-brown)]/80 via-[var(--color-brand-brown)]/25 to-transparent transition duration-300 group-hover:from-[var(--color-brand-green)]/85 group-hover:via-[var(--color-brand-green)]/65 group-hover:to-[var(--color-brand-green)]/55"
      />
      <div className="relative z-10 flex w-full flex-col items-center justify-end text-center transition duration-300 group-hover:justify-center">
        <span className="text-xl font-extrabold tracking-wide uppercase drop-shadow sm:text-2xl">
          {title}
        </span>
        {subtitle && (
          <span className="mt-2 max-w-[22ch] text-xs font-medium text-white/90 opacity-90 transition duration-300 group-hover:opacity-100 sm:text-sm">
            {subtitle}
          </span>
        )}
      </div>
    </a>
  );
}
