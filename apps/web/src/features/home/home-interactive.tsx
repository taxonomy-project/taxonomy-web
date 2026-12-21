'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  CountdownTimer,
  FuwaButton,
  ReviewCarousel,
  SectionHeading,
} from '@taxonomy/ui';
import type { HomeCategoryRow, HomeReviewWithSlug } from '@/data/home';
import type { ComboDeal, Product } from '@/data/types';
import { ComboPicker } from '@/features/checkout/combo-picker';
import { ProductGrid } from '@/features/catalog/product-grid';
import { ROUTES } from '@/lib/routes';

export function HomeCategoryShowcase({
  categories,
}: {
  categories: HomeCategoryRow[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      {categories.map((cat, idx) => {
        const isActive = idx === activeIndex;
        return (
          <Link
            key={cat.slug}
            href={cat.href}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            className={`group grid items-center gap-6 rounded-[var(--radius-xl)] border p-6 transition-all duration-300 sm:p-8 lg:grid-cols-[72px_1fr_280px] ${
              isActive
                ? 'border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow-soft)] shadow-md'
                : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] hover:border-[var(--color-brand-yellow)] hover:bg-[var(--color-brand-yellow-soft)]/70'
            }`}
          >
            <div className="flex items-center justify-between lg:block">
              <span
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold transition ${
                  isActive
                    ? 'bg-[var(--color-brand-green)] text-white'
                    : 'bg-[var(--color-bg-subtle)] text-[var(--color-brand-brown)]'
                }`}
              >
                {cat.indexLabel}
              </span>
              <span className="text-sm font-bold text-[var(--color-brand-green)] lg:hidden">
                Khám phá →
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-extrabold text-[var(--color-brand-brown)] transition group-hover:text-[var(--color-brand-green)] sm:text-3xl">
                  {cat.title}
                </h3>
                <span className="hidden text-sm font-bold text-[var(--color-brand-green)] transition-transform duration-200 group-hover:translate-x-1 lg:inline-flex">
                  Xem danh mục →
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {cat.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--color-brand-brown)] ring-1 ring-[var(--color-border-subtle)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-lg)] bg-white/80 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.imageUrl}
                alt={cat.title}
                className={`aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover transition-transform duration-300 ${
                  isActive
                    ? '-translate-y-1.5 scale-[1.04]'
                    : 'group-hover:-translate-y-1.5 group-hover:scale-[1.04]'
                }`}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function HomeBestSellersGrid({ products }: { products: Product[] }) {
  return <ProductGrid products={products} />;
}

export function HomeReviewSection({
  reviews,
}: {
  reviews: HomeReviewWithSlug[];
}) {
  const router = useRouter();

  return (
    <ReviewCarousel
      reviews={reviews}
      heading="Phản hồi từ khách hàng"
      onViewProduct={(review) => {
        const matched = reviews.find((item) => item.id === review.id);
        router.push(
          matched
            ? ROUTES.PRODUCT_DETAIL(matched.productSlug)
            : ROUTES.PRODUCTS,
        );
      }}
    />
  );
}

export function HomeDealHotSection({
  title,
  subtitle,
  countdownSeconds,
  combos,
}: {
  title: string;
  subtitle: string;
  countdownSeconds: number;
  combos: ComboDeal[];
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-6 text-center">
        <SectionHeading title={title} subtitle={subtitle} />
        <CountdownTimer initialSeconds={countdownSeconds} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {combos.map((combo) => (
          <ComboPicker key={combo.id} deal={combo} />
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <Link href={ROUTES.SPECIAL_OFFERS}>
          <FuwaButton variant="outline-green" size="md">
            XEM TẤT CẢ ƯU ĐÃI SPECIAL OFFERS
          </FuwaButton>
        </Link>
      </div>
    </div>
  );
}
