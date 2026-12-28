'use client';

import { cn, formatVnd } from '../../utils';

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  tone?: 'yellow' | 'outline';
  onChange: (nextValue: number) => void;
  className?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  tone = 'yellow',
  onChange,
  className,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex h-11 w-[124px] items-center justify-between rounded-[var(--radius-sm)] px-2',
        tone === 'yellow'
          ? 'bg-[var(--color-brand-yellow)] text-[var(--color-text-strong)]'
          : 'border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-strong)]',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Giảm số lượng"
        className="inline-flex h-8 w-8 items-center justify-center rounded text-lg font-bold transition hover:bg-[var(--color-brand-brown)]/10 disabled:cursor-not-allowed disabled:opacity-35"
      >
        −
      </button>
      <span
        aria-live="polite"
        className="min-w-[2ch] text-center text-base font-bold tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Tăng số lượng"
        className="inline-flex h-8 w-8 items-center justify-center rounded text-lg font-bold transition hover:bg-[var(--color-brand-brown)]/10 disabled:cursor-not-allowed disabled:opacity-35"
      >
        +
      </button>
    </div>
  );
}

export interface VariantChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function VariantChip({
  label,
  selected = false,
  disabled = false,
  onClick,
  className,
}: VariantChipProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'inline-flex h-9 min-w-[56px] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border px-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40',
        selected
          ? 'border-[var(--color-brand-green)] bg-[var(--color-brand-green)] font-semibold text-white'
          : 'border-[var(--color-brand-brown)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-tint)]',
        className,
      )}
    >
      {label}
    </button>
  );
}

export interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  maxPrice?: number;
  accent?: 'sale' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const PRICE_SIZES = {
  sm: { main: 'text-base', strike: 'text-xs' },
  md: { main: 'text-xl', strike: 'text-sm' },
  lg: { main: 'text-3xl', strike: 'text-lg' },
};

export function PriceDisplay({
  price,
  originalPrice,
  maxPrice,
  accent = 'sale',
  size = 'md',
  className,
}: PriceDisplayProps) {
  const accentClass =
    accent === 'yellow'
      ? 'text-[var(--color-brand-yellow)]'
      : 'text-[var(--color-sale)]';

  if (maxPrice !== undefined && maxPrice > price) {
    return (
      <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
        <span
          className={cn(
            'font-extrabold tracking-tight tabular-nums',
            accentClass,
            PRICE_SIZES[size].main,
          )}
        >
          {formatVnd(price)} - {formatVnd(maxPrice)}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2.5', className)}>
      {originalPrice !== undefined && originalPrice > price && (
        <span
          className={cn(
            'font-medium text-[var(--color-text-muted)] line-through tabular-nums',
            PRICE_SIZES[size].strike,
          )}
        >
          {formatVnd(originalPrice)}
        </span>
      )}
      <span
        className={cn(
          'font-extrabold tracking-tight tabular-nums',
          accentClass,
          PRICE_SIZES[size].main,
        )}
      >
        {formatVnd(price)}
      </span>
    </div>
  );
}

export interface RatingStarsProps {
  rating?: number;
  reviewCount?: number;
  soldText?: string;
  className?: string;
}

export function RatingStars({
  rating = 5,
  reviewCount,
  soldText,
  className,
}: RatingStarsProps) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2 text-xs sm:text-sm',
        className,
      )}
    >
      {soldText && (
        <span className="font-semibold text-[var(--color-brand-brown)]">
          {soldText}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="font-medium text-[var(--color-text-muted)]">
          [{reviewCount}]
        </span>
      )}
      <span
        aria-label={`Đánh giá ${rating} trên 5 sao`}
        className="inline-flex items-center tracking-[0.25em] text-[var(--color-brand-yellow)]"
      >
        {'★'.repeat(rounded)}
        <span className="text-[var(--color-border-default)]">
          {'★'.repeat(5 - rounded)}
        </span>
      </span>
    </div>
  );
}
