'use client';

import Link from 'next/link';
import { useState } from 'react';
import { fuwaButtonClasses, RatingStars } from '@taxonomy/ui';
import type { HomeCategoryRow } from '@/data/home';
import { ROUTES } from '@/lib/routes';

export function HomeCategoryShowcase({
  categories,
  productIdsBySlug = {},
}: {
  categories: HomeCategoryRow[];
  productIdsBySlug?: Record<string, string>;
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  return (
    <div className="divide-y-2 divide-[var(--color-brand-green)] border-b-2 border-[var(--color-brand-green)]">
      {categories.map((cat) => {
        const activeBottle = cat.bottles.find(
          (b) => `${cat.slug}:${b.slug}` === hoveredKey,
        );
        return (
          <div
            key={cat.slug}
            onMouseLeave={() => setHoveredKey(null)}
            className="grid items-end gap-6 pt-12 pb-3 lg:grid-cols-[minmax(0,320px)_1fr]"
          >
            <Link href={cat.href} className="group block space-y-1.5 pb-1">
              <h3 className="text-xl font-extrabold tracking-tight text-[var(--color-brand-green)] uppercase transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                {cat.title}
              </h3>
              <p className="text-sm text-[var(--color-text-body)] sm:text-base">
                {cat.description}
              </p>
            </Link>

            <div className="flex flex-wrap items-end justify-start gap-3 sm:gap-5 lg:justify-end">
              {cat.bottles.map((bottle) => {
                const key = `${cat.slug}:${bottle.slug}`;
                const isActive = hoveredKey === key;
                const bottleHref = productIdsBySlug[bottle.slug]
                  ? ROUTES.PRODUCT_DETAIL(productIdsBySlug[bottle.slug])
                  : bottle.href;
                return (
                  <div
                    key={key}
                    className="relative flex h-28 items-end justify-center sm:h-36 lg:h-40"
                    onMouseEnter={() => setHoveredKey(key)}
                  >
                    {/* Floating soft-yellow tooltip to the left of the hovered bottle (desktop) */}
                    {isActive && (
                      <div
                        role="tooltip"
                        className="pointer-events-none absolute right-full bottom-2 z-30 mr-3 hidden w-64 rounded-[var(--radius-md)] border border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow-soft)] px-4 py-3 text-left shadow-md lg:block"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm leading-snug font-extrabold text-[var(--color-brand-brown)]">
                            {bottle.name}
                          </p>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-sm font-bold text-[var(--color-brand-brown)]"
                          >
                            →
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-brand-brown)]/90">
                          {bottle.description}
                        </p>
                      </div>
                    )}

                    <Link
                      href={bottleHref}
                      onFocus={() => setHoveredKey(key)}
                      onBlur={() => setHoveredKey(null)}
                      aria-label={`${bottle.name} — ${bottle.description}`}
                      className="flex h-full items-end justify-center px-1 focus:outline-none"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={bottle.src}
                        alt={bottle.alt}
                        className={`max-h-full w-auto origin-bottom object-contain transition-all duration-300 ${
                          isActive
                            ? 'relative z-20 -translate-y-1 scale-125 drop-shadow-md'
                            : activeBottle
                              ? 'opacity-80'
                              : 'hover:-translate-y-1 hover:scale-110'
                        }`}
                      />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Mobile / tablet fallback info bar when tapping/focusing a bottle */}
            {activeBottle && (
              <Link
                href={
                  productIdsBySlug[activeBottle.slug]
                    ? ROUTES.PRODUCT_DETAIL(productIdsBySlug[activeBottle.slug])
                    : activeBottle.href
                }
                className="col-span-full flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow-soft)] px-4 py-3 lg:hidden"
              >
                <div>
                  <p className="text-sm font-extrabold text-[var(--color-brand-brown)]">
                    {activeBottle.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-brand-brown)]/90">
                    {activeBottle.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-bold text-[var(--color-brand-brown)]"
                >
                  →
                </span>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface HomeTestimonial {
  id: string;
  productSlug: string;
  productName: string;
  priceText: string;
  originalPriceText: string;
  imageUrl: string;
  title: string;
  body: string;
  reviewer: string;
}

const HOME_TESTIMONIALS: HomeTestimonial[] = [
  {
    id: 'rev-1',
    productSlug: 'nuoc-rua-chen',
    productName: 'Nước rửa chén Fuwa3e',
    priceText: '19.000đ',
    originalPriceText: '23.000đ',
    imageUrl: '/images/home/categories/nrc-500ml.webp',
    title: 'SẢN PHẨM CHẤT LƯỢNG TỐT',
    body: 'Chỉ cần bơm 1 nước rửa chén, chà nhẹ là sạch bong, tráng nước một lần là hết mùi tanh.',
    reviewer: 'Đánh giá bởi chị Ngọc Anh',
  },
  {
    id: 'rev-2',
    productSlug: 'nuoc-giat-huong-cam',
    productName: 'Nước giặt cam Fuwa3e',
    priceText: '20.000đ',
    originalPriceText: '24.000đ',
    imageUrl: '/images/home/categories/nghc-500ml.webp',
    title: 'SẢN PHẨM CÓ MÙI HƯƠNG NHẸ',
    body: 'Quần áo sạch, có lưu hương nhẹ. Da tay mình vẫn mềm mại sau khi giặt.',
    reviewer: 'Đánh giá bởi chị Hải Yến',
  },
  {
    id: 'rev-3',
    productSlug: 'nuoc-rua-tay-dang-bot',
    productName: 'Nước rửa tay dạng bọt Fuwa3e',
    priceText: '98.000đ',
    originalPriceText: '118.000đ',
    imageUrl: '/images/home/categories/nrtdb-500ml.webp',
    title: 'SẢN PHẨM KHÔNG GÂY KHÔ DA',
    body: 'Rửa xong tay không bị nhờn hay khô, mùi hương dễ chịu. Rất hài lòng!',
    reviewer: 'Đánh giá bởi chị Mai Huyền',
  },
];

export function HomeReviewSlider({
  productIdsBySlug = {},
}: {
  productIdsBySlug?: Record<string, string>;
}) {
  const [index, setIndex] = useState(0);
  const current = HOME_TESTIMONIALS[index % HOME_TESTIMONIALS.length];
  const productHref = productIdsBySlug[current.productSlug]
    ? ROUTES.PRODUCT_DETAIL(productIdsBySlug[current.productSlug])
    : ROUTES.PRODUCTS_ALL;

  const goPrev = () =>
    setIndex(
      (prev) =>
        (prev - 1 + HOME_TESTIMONIALS.length) % HOME_TESTIMONIALS.length,
    );
  const goNext = () =>
    setIndex((prev) => (prev + 1) % HOME_TESTIMONIALS.length);

  return (
    <section
      aria-label="Phản hồi từ khách hàng"
      className="w-full bg-[var(--color-brand-yellow)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 sm:px-8">
        <h2 className="text-center text-3xl font-extrabold text-white sm:text-4xl">
          Phản hồi từ khách hàng
        </h2>

        <div className="relative mx-auto flex max-w-4xl items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Đánh giá trước"
            className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/30 text-2xl font-bold text-white transition hover:bg-white hover:text-[var(--color-brand-brown)] sm:inline-flex"
          >
            ‹
          </button>

          <article className="grid w-full items-center gap-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-surface)] px-6 py-8 shadow-md sm:grid-cols-[0.42fr_0.58fr] sm:px-10 sm:py-9">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-40 w-full items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.imageUrl}
                  alt={current.productName}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <p className="text-sm font-bold text-[var(--color-brand-brown)] sm:text-base">
                {current.productName}
              </p>
              <p className="flex items-baseline justify-center gap-2 text-sm tabular-nums">
                <span className="font-extrabold text-[var(--color-sale)]">
                  {current.priceText}
                </span>
                <span className="text-xs text-[var(--color-text-body)] line-through">
                  {current.originalPriceText}
                </span>
              </p>
            </div>

            <div className="space-y-3.5 text-center sm:text-left">
              <h3 className="text-lg font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase sm:text-xl">
                {current.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                {current.body}
              </p>
              <div className="flex flex-col items-center gap-1 pt-1 sm:items-start">
                <RatingStars rating={5} />
                <p className="text-xs font-medium text-[var(--color-text-body)]">
                  {current.reviewer}
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href={productHref}
                  className={fuwaButtonClasses({
                    variant: 'primary',
                    size: 'sm',
                  })}
                >
                  XEM SẢN PHẨM
                </Link>
              </div>
            </div>
          </article>

          <button
            type="button"
            onClick={goNext}
            aria-label="Đánh giá tiếp theo"
            className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/30 text-2xl font-bold text-white transition hover:bg-white hover:text-[var(--color-brand-brown)] sm:inline-flex"
          >
            ›
          </button>
        </div>

        <div className="flex items-center justify-center gap-2.5 sm:hidden">
          {HOME_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Xem đánh giá ${idx + 1}`}
              aria-current={idx === index ? 'true' : undefined}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === index ? 'w-7 bg-white' : 'w-2.5 bg-white/45'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
