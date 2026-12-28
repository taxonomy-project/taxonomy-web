'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ProductCard } from '@taxonomy/ui';
import type { DisplayCatalogProduct as Product } from './featured';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';
import { cartInput, cheapest } from './product-choices';

export function ProductGrid({
  products,
  horizontal = false,
}: {
  products: Product[];
  horizontal?: boolean;
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const [notice, setNotice] = useState('');
  return (
    <>
      <div role="status" className="sticky top-24 z-10">
        {notice && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-green-tint)] p-4 text-sm">
            <span>{notice}</span>
            <Link href={ROUTES.CART} className="font-bold underline">
              Xem giỏ hàng
            </Link>
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={() => setNotice('')}
            >
              ✕
            </button>
          </div>
        )}
      </div>
      <div
        className={
          horizontal
            ? 'grid gap-6 lg:grid-cols-2'
            : 'grid gap-8 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {products.map((product) => {
          const variant = cheapest(product);
          const href =
            product.hrefOverride ??
            (product.slug === 'tat-ca'
              ? ROUTES.PRODUCTS_ALL + '?product=tat-ca'
              : ROUTES.PRODUCT_DETAIL(product.id));
          const open = () => router.push(href);
          return (
            <div
              key={product.id}
              className="relative min-w-0 transition hover:-translate-y-0.5"
            >
              <Link
                aria-label={'Xem ' + product.name}
                href={href}
                className="absolute inset-0 rounded-[var(--radius-lg)]"
              />
              <ProductCard
                variant={horizontal ? 'horizontal' : 'vertical'}
                name={product.name}
                price={variant?.price ?? null}
                originalPrice={variant?.originalPrice}
                soldText={product.soldLabel || product.categoryLabel}
                categoryLabel={product.categoryLabel}
                rating={product.rating ?? null}
                reviewCount={product.reviewCount}
                isBestSeller={product.isBestSeller}
                imageUrl={product.imageUrl}
                className="pointer-events-none relative h-full [&_button]:pointer-events-auto"
                onViewDetails={horizontal ? open : undefined}
                onQuickAdd={() => {
                  if (!variant) return;
                  addItem(cartInput(product, variant, 1));
                  setNotice(
                    'Đã thêm ' +
                      product.name +
                      ' · ' +
                      variant.label +
                      ' vào giỏ.',
                  );
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
