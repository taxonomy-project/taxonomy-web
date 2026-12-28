'use client';

import { cn } from '../../utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: 'default' | 'light';
  className?: string;
}

export function Breadcrumb({
  items,
  tone = 'default',
  className,
}: BreadcrumbProps) {
  const isLight = tone === 'light';
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex flex-wrap items-center gap-2 text-sm font-semibold sm:text-base',
        isLight &&
          'inline-flex rounded-full bg-[var(--color-brand-brown)]/45 px-3.5 py-1 backdrop-blur-xs',
        className,
      )}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span
            key={`${item.label}-${idx}`}
            className="inline-flex items-center gap-2"
          >
            {idx > 0 && (
              <span
                aria-hidden="true"
                className={
                  isLight ? 'text-white/75' : 'text-[var(--color-text-muted)]'
                }
              >
                &gt;
              </span>
            )}
            {item.href && !isLast ? (
              <a
                href={item.href}
                className={
                  isLight
                    ? 'text-white/95 transition hover:text-white hover:underline'
                    : 'text-[var(--color-brand-green)] transition hover:underline'
                }
              >
                {item.label}
              </a>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={
                  isLight
                    ? isLast
                      ? 'text-[var(--color-brand-yellow)]'
                      : 'text-white/90'
                    : isLast
                      ? 'text-[var(--color-brand-brown)]'
                      : 'text-[var(--color-brand-green)]'
                }
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const btnBase =
    'inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-base font-bold transition';

  return (
    <nav
      aria-label="Phân trang"
      className={cn(
        'flex flex-wrap items-center justify-center gap-2',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={currentPage <= 1}
        aria-label="Trang đầu"
        className={cn(
          btnBase,
          'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] disabled:cursor-not-allowed disabled:opacity-35',
        )}
      >
        «
      </button>
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        aria-label="Trang trước"
        className={cn(
          btnBase,
          'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] disabled:cursor-not-allowed disabled:opacity-35',
        )}
      >
        ‹
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              btnBase,
              active
                ? 'bg-[var(--color-brand-green)] text-white shadow-sm'
                : 'border border-transparent text-[var(--color-text-strong)]/45 hover:bg-[var(--color-brand-green-tint)] hover:text-[var(--color-brand-green)]',
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        aria-label="Trang sau"
        className={cn(
          btnBase,
          'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] disabled:cursor-not-allowed disabled:opacity-35',
        )}
      >
        ›
      </button>
      <button
        type="button"
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage >= totalPages}
        aria-label="Trang cuối"
        className={cn(
          btnBase,
          'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] disabled:cursor-not-allowed disabled:opacity-35',
        )}
      >
        »
      </button>
    </nav>
  );
}
