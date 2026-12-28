'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  Breadcrumb,
  DEFAULT_PDP_TABS,
  FuwaButton,
  PriceDisplay,
  ProductInfoTabBar,
  QuantityStepper,
  RatingStars,
  SectionHeading,
  VariantChip,
} from '@taxonomy/ui';
import type { CatalogProduct as Product, CatalogVariant } from './model';
import { useTrackCta } from '@/features/analytics/tracking';
import { useBuyNow } from '@/features/checkout/use-buy-now';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';
import { cartInput, cheapest, priced } from './product-choices';
import { ProductGrid } from './product-grid';

export interface ProductReviewEntry {
  id: string;
  reviewer_name: string;
  rating: number;
  title?: string;
  body: string;
}

export interface ProductQuestionEntry {
  id: string;
  asker_name: string;
  question: string;
  answer?: string;
}

const USP_BOXES = [
  'Thành phần tự nhiên',
  'An toàn & lành tính',
  'Thân thiện với môi trường',
  'Giao hàng toàn quốc',
];

function HighlightIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes('lành')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="h-10 w-10 text-[var(--color-brand-brown)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 22c0-8 10-14 24-12-2 12-8 20-16 20-5 0-8-3-8-8Z" />
        <path d="M8 30c4-4 10-9 18-13" />
      </svg>
    );
  }
  if (lower.includes('trẻ') || lower.includes('bé')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="h-10 w-10 text-[var(--color-brand-brown)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="20" cy="21" r="10" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="28" cy="12" r="3.5" />
        <circle cx="16.5" cy="19.5" r="1" fill="currentColor" />
        <circle cx="23.5" cy="19.5" r="1" fill="currentColor" />
        <path d="M16.5 24.5c1.5 1.5 5.5 1.5 7 0" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-[var(--color-brand-brown)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 7C14 15 11 20 11 25a9 9 0 0 0 18 0c0-5-3-10-9-18Z" />
    </svg>
  );
}

function parseVolumeRank(label: string): number {
  const m = /(\d+(?:[.,]\d+)?)\s*(ml|l|g|kg)\b/i.exec(label);
  if (!m) return Number.MAX_SAFE_INTEGER;
  const num = Number(m[1].replace(',', '.'));
  const unit = m[2].toLowerCase();
  if (unit === 'l' || unit === 'kg') return num * 1000;
  return num;
}

export function ProductDetail({
  product,
  related,
  categoryHref,
  reviews: initialReviews = [],
  questions: initialQuestions = [],
}: {
  product: Product;
  related: Product[];
  categoryHref: string;
  reviews?: ProductReviewEntry[];
  questions?: ProductQuestionEntry[];
}) {
  const buyNow = useBuyNow();
  const { addItem } = useCart();
  const trackCta = useTrackCta();

  const gallery = product.gallery?.length
    ? product.gallery
    : product.imageUrl
      ? [product.imageUrl]
      : [];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const defaultVariant = cheapest(product) ?? product.variants[0];
  const [variant, setVariant] = useState<CatalogVariant | undefined>(
    defaultVariant,
  );
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('info');
  const [notice, setNotice] = useState('');

  // Merge Admin products.faqs with product_questions (deduplicated by question text)
  const adminFaqs: ProductQuestionEntry[] = (product.tabs?.faq ?? []).map(
    (item, idx) => ({
      id: `faq-${idx}`,
      asker_name: 'Câu hỏi thường gặp',
      question: item.question,
      answer: item.answer,
    }),
  );
  const existingQs = new Set(
    initialQuestions.map((q) => q.question.trim().toLowerCase()),
  );
  const mergedQuestions = [
    ...initialQuestions,
    ...adminFaqs.filter(
      (f) => !existingQs.has(f.question.trim().toLowerCase()),
    ),
  ];

  // Local optimistic review & Q&A submission state
  const [reviews, setReviews] = useState<ProductReviewEntry[]>(initialReviews);
  const [questions, setQuestions] =
    useState<ProductQuestionEntry[]>(mergedQuestions);
  const [reviewDraft, setReviewDraft] = useState('');
  const [questionDraft, setQuestionDraft] = useState('');

  // Separate Dung tích (volumes) and Mùi hương (scents) matching Figma Sản phẩm.png
  const volumes = Array.from(
    new Set(
      product.variants
        .map((v) => v.volume || v.label.split('·')[0]?.trim())
        .filter((v): v is string => Boolean(v)),
    ),
  ).sort(
    (a, b) =>
      parseVolumeRank(a) - parseVolumeRank(b) || a.localeCompare(b, 'vi'),
  );
  const scents = Array.from(
    new Set(
      product.variants
        .map((v) => v.scent || v.label.split('·')[1]?.trim())
        .filter((v): v is string => Boolean(v)),
    ),
  );
  const selectedVolume =
    variant?.volume || variant?.label.split('·')[0]?.trim() || volumes[0];
  const selectedScent =
    variant?.scent || variant?.label.split('·')[1]?.trim() || scents[0];

  const selectByVolume = (vol: string) => {
    const exact = product.variants.find(
      (v) =>
        (v.volume || v.label.split('·')[0]?.trim()) === vol &&
        (!selectedScent ||
          (v.scent || v.label.split('·')[1]?.trim()) === selectedScent),
    );
    const fallback = product.variants.find(
      (v) => (v.volume || v.label.split('·')[0]?.trim()) === vol,
    );
    setVariant(exact ?? fallback ?? variant);
    setNotice('');
  };

  const selectByScent = (scent: string) => {
    const exact = product.variants.find(
      (v) =>
        (v.scent || v.label.split('·')[1]?.trim()) === scent &&
        (!selectedVolume ||
          (v.volume || v.label.split('·')[0]?.trim()) === selectedVolume),
    );
    const fallback = product.variants.find(
      (v) => (v.scent || v.label.split('·')[1]?.trim()) === scent,
    );
    setVariant(exact ?? fallback ?? variant);
    setNotice('');
  };

  const item = priced(variant) ? cartInput(product, variant, quantity) : null;
  const activePhoto = gallery[activePhotoIndex] ?? product.imageUrl;
  const highlights = product.highlights?.length
    ? product.highlights
    : ['Làm sạch', 'Lành tính', 'An toàn cho trẻ em'];

  const scrollToSection = (key: string) => {
    setTab(key);
    const el = document.getElementById(`pdp-${key}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = reviewDraft.trim();
    if (!text) return;
    setReviews((prev) => [
      {
        id: 'local-' + Date.now(),
        reviewer_name: 'Khách hàng FUWA3E',
        rating: 5,
        body: text,
      },
      ...prev,
    ]);
    setReviewDraft('');
  };

  const handleQuestionSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = questionDraft.trim();
    if (!text) return;
    setQuestions((prev) => [
      {
        id: 'local-q-' + Date.now(),
        asker_name: 'Khách hàng FUWA3E',
        question: text,
      },
      ...prev,
    ]);
    setQuestionDraft('');
  };

  return (
    <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-[var(--container-pad)] py-8 wrap-anywhere lg:py-12">
      {/* Breadcrumb matching Figma Sản phẩm.png */}
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: ROUTES.HOME },
          { label: 'Sản phẩm', href: ROUTES.PRODUCTS },
          ...(product.category
            ? [{ label: product.categoryLabel, href: categoryHref }]
            : []),
          { label: product.name },
        ]}
      />

      {/* Top 3-column Figma PDP layout: Gallery + Info/Variants + 4 USP Boxes */}
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)_150px] xl:gap-10">
        {/* Left: Main square photo + vertical thumbnail strip on the right */}
        <div
          className={
            gallery.length > 1 ? 'grid gap-3 sm:grid-cols-[1fr_92px]' : 'block'
          }
        >
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)]">
            {activePhoto ? (
              <Image
                priority
                unoptimized
                src={activePhoto}
                alt={product.name}
                width={760}
                height={760}
                className="h-full w-full object-cover"
              />
            ) : (
              <p className="text-sm text-[var(--color-text-body)]">
                Chưa có ảnh sản phẩm
              </p>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto sm:flex-col sm:overflow-visible">
              {gallery.slice(0, 4).map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`Xem ảnh ${idx + 1} của ${product.name}`}
                  aria-current={idx === activePhotoIndex ? 'true' : undefined}
                  className={`aspect-square w-20 shrink-0 cursor-pointer overflow-hidden rounded-[var(--radius-sm)] border-2 bg-[var(--color-bg-subtle)] transition sm:w-full ${
                    idx === activePhotoIndex
                      ? 'border-[var(--color-brand-green)]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${product.name} - góc ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Middle: Product Meta, Separate Volume & Scent Chips, Red Sale Price, Add to Cart */}
        <div className="space-y-4">
          <Link
            className="inline-flex rounded-[var(--radius-xs)] bg-[var(--color-bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-text-body)] transition hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)]"
            href={categoryHref}
          >
            {product.category ? product.categoryLabel : 'Tất cả sản phẩm'}
          </Link>

          <h1 className="text-2xl leading-tight font-extrabold text-[var(--color-brand-brown)] uppercase sm:text-3xl lg:text-4xl">
            {product.name}
          </h1>

          <div className="flex items-center gap-2.5 text-sm">
            {product.reviewCount !== undefined && product.reviewCount > 0 && (
              <span className="font-semibold text-[var(--color-text-body)] tabular-nums">
                [{product.reviewCount}]
              </span>
            )}
            <RatingStars rating={product.rating ?? 5} />
          </div>

          <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--color-text-body)] sm:text-base">
            {product.shortDescription}
          </p>

          {/* Dung tích & Mùi hương */}
          {product.variants.length > 0 ? (
            <div className="space-y-3 pt-2">
              {volumes.length > 0 && (
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-[var(--color-brand-brown)]">
                    Dung tích
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {volumes.map((vol) => (
                      <VariantChip
                        key={vol}
                        selected={vol === selectedVolume}
                        label={vol}
                        onClick={() => selectByVolume(vol)}
                      />
                    ))}
                  </div>
                </fieldset>
              )}

              {scents.length > 0 && (
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-[var(--color-brand-brown)]">
                    Mùi hương
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {scents.map((scent) => (
                      <VariantChip
                        key={scent}
                        selected={scent === selectedScent}
                        label={scent}
                        onClick={() => selectByScent(scent)}
                      />
                    ))}
                  </div>
                </fieldset>
              )}
            </div>
          ) : (
            <p className="text-sm">Chưa có tùy chọn đang bán.</p>
          )}

          {/* Sale Price in Figma Red + Strikethrough Original Price */}
          <div aria-live="polite" className="pt-2">
            {item ? (
              <PriceDisplay
                price={item.unitPrice}
                originalPrice={variant?.originalPrice}
                accent="sale"
                size="lg"
              />
            ) : (
              <p className="font-semibold text-[var(--color-brand-brown)]">
                Chưa có giá
              </p>
            )}
          </div>

          {/* Inline Add to Cart + Yellow Quantity Stepper + Buy Now */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <FuwaButton
              disabled={!item}
              variant="soft-yellow"
              size="md"
              onClick={() => {
                if (!item) return;
                trackCta('add-to-cart');
                addItem(item);
                setNotice(
                  'Đã thêm ' + quantity + ' × ' + item.variantLabel + '.',
                );
              }}
            >
              Thêm vào giỏ hàng
            </FuwaButton>
            {item && (
              <QuantityStepper
                value={quantity}
                onChange={(next) => {
                  if (next !== quantity) trackCta('quantity-change');
                  setQuantity(next);
                }}
              />
            )}
            <FuwaButton
              disabled={!item}
              variant="solid-green"
              size="md"
              onClick={() => {
                if (!item) return;
                trackCta('buy-now');
                buyNow(item);
              }}
            >
              Mua ngay
            </FuwaButton>
          </div>

          {notice && (
            <p
              role="status"
              className="rounded-[var(--radius-sm)] bg-[var(--color-brand-yellow-soft)] px-4 py-2.5 text-sm font-medium text-[var(--color-brand-brown)]"
            >
              {notice}{' '}
              <Link
                href={ROUTES.CART}
                className="font-extrabold text-[var(--color-brand-green)] underline"
              >
                Xem giỏ hàng
              </Link>
            </p>
          )}
        </div>

        {/* Right: 4 Stacked Green-Bordered USP Cards matching Figma Sản phẩm.png */}
        <aside className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
          {USP_BOXES.map((label) => (
            <div
              key={label}
              className="flex min-h-[76px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-brand-green)] bg-white px-3 py-3 text-center text-xs leading-snug font-semibold text-[var(--color-brand-brown)] sm:text-sm"
            >
              {label}
            </div>
          ))}
        </aside>
      </div>

      {/* 5-Tab Navigation Bar */}
      <ProductInfoTabBar
        tabs={DEFAULT_PDP_TABS}
        activeKey={tab}
        onChange={scrollToSection}
      />

      {/* 5 Stacked Detail Sections matching Figma Sản phẩm.png */}
      <div className="divide-y divide-[var(--color-border-subtle)]">
        {/* 1. Thông tin sản phẩm + 3 Icons */}
        <section
          id="pdp-info"
          className="scroll-mt-32 grid items-center gap-8 py-8 lg:grid-cols-[1.45fr_0.55fr]"
        >
          <div className="space-y-2.5">
            <h2 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
              Thông tin sản phẩm
            </h2>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--color-text-body)] sm:text-base">
              {product.tabs?.info || product.shortDescription}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {highlights.slice(0, 3).map((hl) => (
              <div key={hl} className="flex flex-col items-center gap-2">
                <HighlightIcon label={hl} />
                <span className="text-xs font-bold text-[var(--color-brand-brown)]">
                  {hl}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Thành phần */}
        <section id="pdp-ingredients" className="scroll-mt-32 space-y-2.5 py-8">
          <h2 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
            Thành phần
          </h2>
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--color-text-body)] sm:text-base">
            {product.tabs?.ingredients ||
              'Xem bảng thành phần chi tiết trên bao bì sản phẩm.'}
          </p>
        </section>

        {/* 3. Hướng dẫn sử dụng */}
        <section id="pdp-usage" className="scroll-mt-32 space-y-2.5 py-8">
          <h2 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
            Hướng dẫn sử dụng
          </h2>
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--color-text-body)] sm:text-base">
            {product.tabs?.usage ||
              'Đọc hướng dẫn về liều lượng trên bao bì trước khi dùng.'}
          </p>
        </section>

        {/* 4. Đánh giá */}
        <section
          id="pdp-reviews"
          className="scroll-mt-32 grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
              Đánh giá ({product.reviewCount ?? reviews.length})
            </h2>
            <div className="grid gap-6 sm:grid-cols-[175px_1fr]">
              <div className="space-y-1.5">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const starCount = reviews.filter(
                    (r) => Math.round(r.rating) === stars,
                  ).length;
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <RatingStars rating={stars} />
                      <span className="text-xs font-medium text-[var(--color-text-secondary)] tabular-nums">
                        ({starCount})
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="space-y-4">
                {reviews.length ? (
                  reviews.map((rev) => (
                    <article key={rev.id} className="space-y-1">
                      <p className="text-sm font-bold text-[var(--color-brand-brown)] italic">
                        {rev.reviewer_name}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                        {rev.body}
                      </p>
                    </article>
                  ))
                ) : (
                  <p className="text-sm text-[var(--color-text-body)]">
                    Chưa có đánh giá chi tiết cho sản phẩm này.
                  </p>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-3">
            <label
              htmlFor="pdp-review-input"
              className="block text-sm font-extrabold text-[var(--color-brand-brown)]"
            >
              Mời bạn đánh giá sản phẩm
            </label>
            <textarea
              id="pdp-review-input"
              rows={4}
              value={reviewDraft}
              onChange={(e) => setReviewDraft(e.target.value)}
              placeholder="Viết đánh giá..."
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-brand-brown)]/60 bg-white p-3.5 text-sm text-[var(--color-brand-brown)] placeholder:text-[var(--color-text-body)] focus:border-[var(--color-brand-green)] focus:outline-none"
            />
            <FuwaButton type="submit" variant="outline-green" size="sm">
              Gửi đánh giá
            </FuwaButton>
          </form>
        </section>

        {/* 5. Hỏi đáp */}
        <section
          id="pdp-faq"
          className="scroll-mt-32 grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
              Hỏi đáp
            </h2>
            {questions.length ? (
              <div className="space-y-4">
                {questions.map((q) => (
                  <article key={q.id} className="space-y-1">
                    <p className="text-sm font-bold text-[var(--color-brand-brown)] italic">
                      {q.asker_name}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                      {q.question}
                    </p>
                    {q.answer && (
                      <p className="rounded-[var(--radius-sm)] bg-[var(--color-brand-yellow-soft)]/70 px-3.5 py-2 text-xs leading-relaxed text-[var(--color-brand-brown)]">
                        <strong>FUWA3E trả lời:</strong> {q.answer}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[var(--color-text-body)]">
                Chưa có câu hỏi nào cho sản phẩm này.
              </p>
            )}
          </div>

          <form onSubmit={handleQuestionSubmit} className="space-y-3">
            <label
              htmlFor="pdp-question-input"
              className="block text-sm font-extrabold text-[var(--color-brand-brown)]"
            >
              Bạn có thắc mắc?
            </label>
            <textarea
              id="pdp-question-input"
              rows={4}
              value={questionDraft}
              onChange={(e) => setQuestionDraft(e.target.value)}
              placeholder="Viết câu hỏi"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-brand-brown)]/60 bg-white p-3.5 text-sm text-[var(--color-brand-brown)] placeholder:text-[var(--color-text-body)] focus:border-[var(--color-brand-green)] focus:outline-none"
            />
            <FuwaButton type="submit" variant="outline-green" size="sm">
              Gửi câu hỏi
            </FuwaButton>
          </form>
        </section>
      </div>

      {/* Bạn có thể thích */}
      {related.length > 0 && (
        <section className="pt-4">
          <SectionHeading title="Bạn có thể thích" className="mb-8" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
