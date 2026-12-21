'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  DEFAULT_PDP_TABS,
  FuwaButton,
  PriceDisplay,
  ProductInfoTabBar,
  QuantityStepper,
  RatingStars,
  SectionHeading,
  UspBadgeCard,
  VariantChip,
} from '@taxonomy/ui';
import type { Product } from '@/data/types';
import { useBuyNow } from '@/features/checkout/use-buy-now';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';
import { cartInput, cheapest } from './product-choices';
import { ProductGrid } from './product-grid';

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const buyNow = useBuyNow();
  const { addItem } = useCart();
  const [variant, setVariant] = useState(cheapest(product));
  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(0);
  const [tab, setTab] = useState('info');
  const [notice, setNotice] = useState('');
  const images = product.gallery?.length ? product.gallery : [product.imageUrl];
  const item = cartInput(product, variant, quantity);
  const tabs = product.tabs;
  const content: Record<string, React.ReactNode> = {
    info: tabs?.info ?? product.shortDescription,
    ingredients: tabs?.ingredients,
    usage: tabs?.usage,
    reviews: tabs?.reviewsSummary,
    faq: tabs?.faq?.map(({ question, answer }) => (
      <details
        key={question}
        className="border-b border-[var(--color-border-subtle)] py-3"
      >
        <summary className="cursor-pointer font-bold">{question}</summary>
        <p className="mt-2">{answer}</p>
      </details>
    )),
  };
  return (
    <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-[var(--container-pad)] py-10 lg:py-16">
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
        <div>
          <Image
            priority
            unoptimized
            src={images[photo]}
            alt={product.name + ' · Ảnh ' + (photo + 1)}
            width={900}
            height={640}
            className="w-full rounded-[var(--radius-lg)]"
          />
          <div className="mt-4 flex gap-3">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-pressed={photo === index}
                aria-label={'Xem ảnh ' + (index + 1)}
                onClick={() => setPhoto(index)}
                className="overflow-hidden rounded-[var(--radius-sm)] border-2 border-transparent aria-pressed:border-[var(--color-brand-green)]"
              >
                <Image unoptimized src={src} alt="" width={96} height={68} />
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <Link
            className="text-sm font-bold text-[var(--color-brand-green)]"
            href={ROUTES.PRODUCT_CATEGORY(product.category)}
          >
            {product.categoryLabel}
          </Link>
          <h1 className="text-3xl font-extrabold text-[var(--color-brand-brown)] uppercase lg:text-4xl">
            {product.name}
          </h1>
          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
          <div aria-live="polite">
            <PriceDisplay
              price={variant.price}
              originalPrice={variant.originalPrice}
              size="lg"
            />
          </div>
          <p>{product.shortDescription}</p>
          {(['volume', 'scent'] as const).map((field) => {
            const options = Array.from(
              new Set(product.variants.map((v) => v[field]).filter(Boolean)),
            );
            if (!options.length) return null;
            const other = field === 'volume' ? 'scent' : 'volume';
            return (
              <fieldset key={field}>
                <legend className="mb-2 font-semibold">
                  {field === 'volume'
                    ? variant.volume?.includes('kg')
                      ? 'Khối lượng'
                      : 'Dung tích'
                    : 'Mùi hương'}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {options.map((value) => {
                    const choices = product.variants.filter(
                      (v) => v[field] === value && v.inStock,
                    );
                    const next =
                      choices.find((v) => v[other] === variant[other]) ??
                      choices[0];
                    return (
                      <VariantChip
                        key={value}
                        label={value!}
                        disabled={!next}
                        selected={variant[field] === value}
                        onClick={() => {
                          setVariant(next);
                          setNotice('');
                        }}
                      />
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold">Số lượng</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>
          <div className="flex flex-wrap gap-3">
            <FuwaButton
              variant="soft-yellow"
              onClick={() => {
                addItem(item);
                setNotice('Đã thêm ' + quantity + ' × ' + variant.label + '.');
              }}
            >
              Thêm vào giỏ hàng
            </FuwaButton>
            <FuwaButton onClick={() => buyNow(item)}>Mua ngay</FuwaButton>
          </div>
          <p role="status" className="text-sm">
            {notice && (
              <>
                {notice}{' '}
                <Link href={ROUTES.CART} className="font-bold underline">
                  Xem giỏ hàng
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {product.uspBadges?.map((badge) => (
          <UspBadgeCard
            key={badge.title}
            label={badge.title}
            detail={badge.subtitle}
          />
        ))}
      </div>
      <section
        onKeyDown={(e) => {
          if (
            !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key) ||
            !(e.target instanceof HTMLElement) ||
            e.target.role !== 'tab'
          )
            return;
          e.preventDefault();
          const buttons = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>('[role=tab]'),
          );
          const index = buttons.findIndex((b) => b === e.target);
          const next =
            e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? buttons.length - 1
                : (index + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) %
                  buttons.length;
          buttons[next].focus();
          buttons[next].click();
        }}
      >
        <ProductInfoTabBar activeKey={tab} onChange={setTab} />
        <div
          role="tabpanel"
          tabIndex={0}
          aria-label={DEFAULT_PDP_TABS.find((t) => t.key === tab)?.label}
          className="min-h-32 px-4 py-6 leading-7"
        >
          {content[tab]}
        </div>
      </section>
      <section>
        <SectionHeading title="Sản phẩm gợi ý" className="mb-8" />
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
