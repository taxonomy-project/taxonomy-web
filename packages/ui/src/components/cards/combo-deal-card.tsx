'use client';

import { cn, formatVnd } from '../../utils';
import { FuwaButton } from '../controls/button';

export interface ComboDealCardProps {
  title: string;
  priceRangeText: string;
  description: string;
  savingsAmount: number;
  optionA: string;
  optionB: string;
  giftText: string;
  imageUrl?: string;
  onBuyClick?: () => void;
  className?: string;
}

export function ComboDealCard({
  title,
  priceRangeText,
  description,
  savingsAmount,
  optionA,
  optionB,
  giftText,
  imageUrl,
  onBuyClick,
  className,
}: ComboDealCardProps) {
  return (
    <article
      className={cn(
        'relative flex flex-col justify-between gap-5 overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] p-6 sm:p-8',
        className,
      )}
    >
      {/* Rotated Savings Ribbon */}
      <div
        aria-label={`Tiết kiệm ${formatVnd(savingsAmount)}`}
        className="pointer-events-none absolute top-5 -right-10 rotate-[28deg] bg-[var(--color-sale)] px-10 py-1.5 text-center text-xs font-extrabold tracking-wide text-white uppercase shadow-sm"
      >
        TIẾT KIỆM {formatVnd(savingsAmount)}
      </div>

      {/* Header */}
      <div className="space-y-1.5 pr-16">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-extrabold text-[var(--color-brand-brown)] uppercase">
            {title}
          </h3>
          <span className="text-xl font-extrabold text-[var(--color-brand-yellow)] tabular-nums sm:text-2xl">
            {priceRangeText}
          </span>
        </div>
        <p className="text-sm text-[var(--color-text-body)] sm:text-base">
          {description}
        </p>
      </div>

      {/* Media */}
      <div className="flex h-44 items-center justify-center overflow-hidden rounded-[var(--radius-lg)] bg-white/75 p-4">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="text-center">
            <span className="inline-block rounded-full bg-[var(--color-brand-yellow)]/25 px-4 py-1 text-xs font-bold text-[var(--color-brand-brown)]">
              Ảnh bộ sản phẩm {title}
            </span>
          </div>
        )}
      </div>

      {/* Product options */}
      <div className="flex flex-col items-center gap-2 sm:flex-row">
        <div className="w-full flex-1 rounded-[var(--radius-sm)] bg-[var(--color-brand-brown)]/[0.06] px-3.5 py-2.5 text-center text-sm font-semibold text-[var(--color-brand-brown)]">
          {optionA}
        </div>
        <span className="shrink-0 text-xs font-bold text-[var(--color-text-body)] uppercase">
          hoặc
        </span>
        <div className="w-full flex-1 rounded-[var(--radius-sm)] bg-[var(--color-brand-brown)]/[0.06] px-3.5 py-2.5 text-center text-sm font-semibold text-[var(--color-brand-brown)]">
          {optionB}
        </div>
      </div>

      {/* Gift Bar */}
      <div className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-[var(--color-brand-green)] px-3.5 py-2.5 text-white">
        <span className="shrink-0 rounded-full bg-[var(--color-brand-yellow-soft)] px-3 py-0.5 text-xs font-extrabold text-[var(--color-brand-green)] uppercase">
          TẶNG
        </span>
        <span className="text-sm font-semibold">{giftText}</span>
      </div>

      {/* CTA */}
      <div className="flex justify-center pt-1">
        <FuwaButton variant="primary" size="md" onClick={onBuyClick}>
          MUA NGAY
        </FuwaButton>
      </div>
    </article>
  );
}
