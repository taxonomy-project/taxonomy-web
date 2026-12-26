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
  SectionHeading,
  VariantChip,
} from '@taxonomy/ui';
import type { CatalogProduct as Product, CatalogVariant } from './model';
import { useBuyNow } from '@/features/checkout/use-buy-now';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';
import { cartInput, cheapest, priced } from './product-choices';
import { ProductGrid } from './product-grid';

export function ProductDetail({
  product,
  related,
  categoryHref,
}: {
  product: Product;
  related: Product[];
  categoryHref: string;
}) {
  const buyNow = useBuyNow();
  const { addItem } = useCart();
  const [variant, setVariant] = useState<CatalogVariant | undefined>(
    cheapest(product) ?? product.variants[0],
  );
  const [quantity, setQuantity] = useState(1);

  const [tab, setTab] = useState('info');
  const [notice, setNotice] = useState('');
  const item = priced(variant) ? cartInput(product, variant, quantity) : null;
  const content: Record<string, string | undefined> = {
    info:
      product.tabs?.info ||
      product.shortDescription ||
      'Chưa cập nhật mô tả sản phẩm.',
    ingredients: product.tabs?.ingredients,
    usage: product.tabs?.usage,
  };
  const tabs = DEFAULT_PDP_TABS.filter((t) => content[t.key]);
  return (
    <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-[var(--container-pad)] py-10 wrap-anywhere lg:py-16">
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
        <div className="grid aspect-square place-items-center rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {product.imageUrl ? (
            <Image
              priority
              unoptimized
              src={product.imageUrl}
              alt={product.name}
              width={720}
              height={720}
              className="aspect-square object-contain"
            />
          ) : (
            <p>Chưa có ảnh sản phẩm</p>
          )}
        </div>
        <div className="space-y-5">
          <Link
            className="text-sm font-bold text-[var(--color-brand-green)]"
            href={categoryHref}
          >
            {product.category ? product.categoryLabel : 'Tất cả sản phẩm'}
          </Link>
          <h1 className="text-3xl font-extrabold text-[var(--color-brand-brown)] uppercase lg:text-4xl">
            {product.name}
          </h1>
          <div aria-live="polite">
            {item ? (
              <PriceDisplay price={item.unitPrice} size="lg" />
            ) : (
              <p className="font-semibold">Chưa có giá</p>
            )}
          </div>
          <p className="whitespace-pre-wrap">{product.shortDescription}</p>
          {product.variants.length ? (
            <fieldset>
              <legend className="mb-2 font-semibold">Tùy chọn</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <VariantChip
                    key={v.id}
                    selected={v.id === variant?.id}
                    label={v.label}
                    onClick={() => {
                      setVariant(v);
                      setNotice('');
                    }}
                  />
                ))}
              </div>
            </fieldset>
          ) : (
            <p>Chưa có tùy chọn đang bán.</p>
          )}
          {item && (
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold">Số lượng</span>
              <QuantityStepper value={quantity} onChange={setQuantity} />
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <FuwaButton
              disabled={!item}
              variant="soft-yellow"
              onClick={() => {
                if (!item) return;
                addItem(item);
                setNotice(
                  'Đã thêm ' + quantity + ' × ' + item.variantLabel + '.',
                );
              }}
            >
              Thêm vào giỏ hàng
            </FuwaButton>
            <FuwaButton
              disabled={!item}
              onClick={() => {
                if (item) buyNow(item);
              }}
            >
              Mua ngay
            </FuwaButton>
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
        <ProductInfoTabBar tabs={tabs} activeKey={tab} onChange={setTab} />
        <div
          role="tabpanel"
          tabIndex={0}
          aria-label={DEFAULT_PDP_TABS.find((t) => t.key === tab)?.label}
          className="min-h-32 whitespace-pre-wrap px-4 py-6 leading-7"
        >
          {content[tab]}
        </div>
      </section>
      {related.length > 0 && (
        <section>
          <SectionHeading title="Sản phẩm gợi ý" className="mb-8" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
