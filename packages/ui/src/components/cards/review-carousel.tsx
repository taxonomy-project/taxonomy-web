'use client';

import { useState } from 'react';
import { cn } from '../../utils';
import { FuwaButton } from '../controls/button';
import { PriceDisplay, RatingStars } from '../controls/ecommerce-controls';

export interface CustomerReviewItem {
  id: string;
  productName: string;
  price: number;
  originalPrice?: number;
  imageUrl?: string;
  reviewTitle: string;
  reviewBody: string;
  rating?: number;
  reviewerName: string;
}

export interface CustomerReviewCardProps {
  review: CustomerReviewItem;
  onViewProduct?: (review: CustomerReviewItem) => void;
  className?: string;
}

export function CustomerReviewCard({
  review,
  onViewProduct,
  className,
}: CustomerReviewCardProps) {
  return (
    <article
      className={cn(
        'mx-auto grid w-full max-w-[1096px] gap-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-surface)] p-6 sm:p-8 lg:grid-cols-[36%_64%] lg:items-center',
        className,
      )}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Left: Product preview */}
      <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] p-5 text-center">
        <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-white">
          {review.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={review.imageUrl}
              alt={review.productName}
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <span className="text-xl font-extrabold text-[var(--color-brand-green)]">
              FUWA3E
            </span>
          )}
        </div>
        <h4 className="text-base font-bold text-[var(--color-brand-brown)] uppercase">
          {review.productName}
        </h4>
        <PriceDisplay
          price={review.price}
          originalPrice={review.originalPrice}
          accent="sale"
          size="md"
        />
      </div>

      {/* Right: Customer quote */}
      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <h3 className="text-xl font-extrabold text-[var(--color-brand-brown)] uppercase sm:text-2xl">
            {review.reviewTitle}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
            “{review.reviewBody}”
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="space-y-1">
            <RatingStars rating={review.rating ?? 5} />
            <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
              Đánh giá bởi {review.reviewerName}
            </p>
          </div>
          <FuwaButton
            variant="primary"
            size="sm"
            onClick={() => onViewProduct?.(review)}
          >
            XEM SẢN PHẨM
          </FuwaButton>
        </div>
      </div>
    </article>
  );
}

export interface ReviewCarouselProps {
  reviews: CustomerReviewItem[];
  heading?: string;
  onViewProduct?: (review: CustomerReviewItem) => void;
  className?: string;
}

export function ReviewCarousel({
  reviews,
  heading = 'Phản hồi từ khách hàng',
  onViewProduct,
  className,
}: ReviewCarouselProps) {
  const [index, setIndex] = useState(0);
  if (reviews.length === 0) return null;

  const safeIdx = index % reviews.length;
  const goPrev = () =>
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  const goNext = () => setIndex((prev) => (prev + 1) % reviews.length);

  return (
    <section
      aria-label={heading}
      className={cn(
        'w-full rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow)] px-4 py-12 sm:px-8',
        className,
      )}
    >
      <div className="mx-auto max-w-[var(--container-max)] space-y-8">
        <h2 className="text-center text-2xl font-extrabold text-white sm:text-4xl">
          {heading}
        </h2>

        <div className="relative flex items-center justify-center gap-4">
          {reviews.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Đánh giá trước"
              className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[var(--color-brand-brown)] shadow-md transition hover:bg-[var(--color-brand-green)] hover:text-white md:inline-flex"
            >
              ‹
            </button>
          )}

          <CustomerReviewCard
            review={reviews[safeIdx]}
            onViewProduct={onViewProduct}
          />

          {reviews.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Đánh giá tiếp theo"
              className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[var(--color-brand-brown)] shadow-md transition hover:bg-[var(--color-brand-green)] hover:text-white md:inline-flex"
            >
              ›
            </button>
          )}
        </div>

        {reviews.length > 1 && (
          <div className="flex items-center justify-center gap-2.5">
            {reviews.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Xem đánh giá ${idx + 1}`}
                aria-current={idx === safeIdx ? 'true' : undefined}
                className={cn(
                  'h-3 cursor-pointer rounded-full transition-all',
                  idx === safeIdx
                    ? 'w-8 bg-white'
                    : 'w-3 bg-[var(--color-brand-brown)]/30 hover:bg-white/70',
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
