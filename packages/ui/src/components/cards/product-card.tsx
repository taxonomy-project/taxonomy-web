'use client';

import { cn } from '../../utils';
import { FuwaButton } from '../controls/button';
import { PriceDisplay, RatingStars } from '../controls/ecommerce-controls';

export interface ProductCardProps {
  variant?: 'vertical' | 'horizontal';
  name: string;
  price: number | null;
  originalPrice?: number;
  categoryLabel?: string;
  isBestSeller?: boolean;
  reviewCount?: number;
  rating?: number | null;
  soldText?: string;
  imageUrl?: string;
  imageAlt?: string;
  onViewDetails?: () => void;
  onQuickAdd?: () => void;
  className?: string;
}

function ProductPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--color-brand-yellow-soft)] to-[var(--color-brand-green-tint)] p-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-brand-yellow)]/30 text-2xl font-extrabold text-[var(--color-brand-green)]">
        3E
      </div>
      <span className="line-clamp-2 max-w-[14ch] text-xs font-semibold text-[var(--color-brand-brown)]/80">
        {label}
      </span>
    </div>
  );
}

export function ProductCard({
  variant = 'vertical',
  name,
  price,
  originalPrice,
  categoryLabel,
  isBestSeller = false,
  reviewCount,
  rating = 5,
  soldText,
  imageUrl,
  imageAlt,
  onViewDetails,
  onQuickAdd,
  className,
}: ProductCardProps) {
  if (variant === 'horizontal') {
    return (
      <article
        className={cn(
          'group grid overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)] transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:grid-cols-[38%_62%]',
          className,
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-white/60 sm:aspect-auto sm:min-h-[240px]">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={imageAlt ?? name}
              className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
            />
          ) : (
            <ProductPlaceholder label={name} />
          )}
        </div>

        <div className="flex flex-col justify-between gap-3 p-5 sm:p-6">
          <div className="space-y-2.5">
            {(isBestSeller || categoryLabel) && (
              <div className="flex flex-wrap items-center gap-2">
                {isBestSeller && (
                  <span className="inline-flex h-8 items-center rounded-[var(--radius-sm)] bg-[var(--color-text-body)] px-3 text-xs font-semibold text-white">
                    Best seller
                  </span>
                )}
                {categoryLabel && (
                  <span className="inline-flex h-8 items-center rounded-[var(--radius-sm)] bg-[var(--color-brand-green-tint)] px-3 text-xs font-semibold text-[var(--color-brand-green)]">
                    {categoryLabel}
                  </span>
                )}
              </div>
            )}

            <h3 className="text-lg font-bold tracking-tight text-[var(--color-brand-brown)] uppercase sm:text-xl">
              {name}
            </h3>

            {rating !== null && (
              <RatingStars rating={rating} reviewCount={reviewCount} />
            )}

            {price === null ? (
              <p className="font-semibold text-[var(--color-brand-green)]">
                Chưa có giá
              </p>
            ) : (
              <PriceDisplay
                price={price}
                originalPrice={originalPrice}
                accent="sale"
                size="md"
              />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <FuwaButton variant="subtle-dark" size="sm" onClick={onViewDetails}>
              Xem thông tin
            </FuwaButton>
            <button
              type="button"
              disabled={price === null}
              onClick={onQuickAdd}
              aria-label={`Thêm ${name} vào giỏ hàng`}
              className="inline-flex h-9 w-11 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-brand-green)] bg-white text-[var(--color-brand-green)] transition hover:bg-[var(--color-brand-green)] hover:text-white"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                <path d="M12 6v4m-2-2h4" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'group flex flex-col gap-3 rounded-[var(--radius-lg)] transition duration-300',
        className,
      )}
    >
      <div
        onClick={onViewDetails}
        role={onViewDetails ? 'button' : undefined}
        tabIndex={onViewDetails ? 0 : undefined}
        onKeyDown={(e) => {
          if (onViewDetails && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onViewDetails();
          }
        }}
        className="relative aspect-square overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] transition duration-300 group-hover:shadow-md"
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={imageAlt ?? name}
            className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
          />
        ) : (
          <ProductPlaceholder label={name} />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="font-semibold text-[var(--color-brand-brown)]">
          {soldText ?? 'Đã bán 10k+'}
        </span>
        {rating !== null && (
          <RatingStars rating={rating} reviewCount={reviewCount} />
        )}
      </div>

      <h3 className="text-lg font-bold tracking-tight text-[var(--color-brand-brown)] uppercase transition group-hover:text-[var(--color-brand-green)] sm:text-xl">
        {name}
      </h3>

      {price === null ? (
        <p className="font-semibold text-[var(--color-brand-green)]">
          Chưa có giá
        </p>
      ) : (
        <PriceDisplay
          price={price}
          originalPrice={originalPrice}
          accent="sale"
          size="md"
        />
      )}
    </article>
  );
}
