'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CartItemRow,
  formatVnd,
  FuwaButton,
  FuwaCheckbox,
  SectionHeading,
} from '@taxonomy/ui';
import {
  PageTracking,
  useAnalyticsEnabled,
  useTrackCta,
} from '@/features/analytics/tracking';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';

export function CartPage() {
  const cart = useCart();
  const router = useRouter();
  const trackingEnabled = useAnalyticsEnabled();
  const trackCta = useTrackCta();
  return (
    <section className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-12">
      {trackingEnabled && <PageTracking page="cart" />}
      <SectionHeading
        as="h1"
        title="Giỏ hàng"
        variant="accent-bar"
        className="mb-8"
      />
      {!cart.hydrated ? (
        <p role="status">Đang tải giỏ hàng…</p>
      ) : !cart.items.length ? (
        <div className="space-y-6 py-16 text-center">
          <p>Giỏ hàng của bạn đang trống.</p>
          <FuwaButton
            variant="solid-green"
            onClick={() => {
              trackCta('explore');
              router.push(ROUTES.PRODUCTS_ALL);
            }}
          >
            Khám phá sản phẩm
          </FuwaButton>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <FuwaCheckbox
              label={'Chọn tất cả (' + cart.totalCount + ')'}
              checked={cart.allSelected}
              onChange={cart.toggleAll}
            />
            <Link
              className="text-sm font-bold text-[var(--color-brand-green)] underline"
              href={ROUTES.PRODUCTS_ALL}
            >
              Tiếp tục mua sắm
            </Link>
          </div>
          <ul className="space-y-4 pb-6">
            {cart.items.map((item) => (
              <li
                key={item.key}
                ref={(node) => {
                  // CartItemRow does not expose a label prop for its checkbox.
                  node
                    ?.querySelector('input[type="checkbox"]')
                    ?.setAttribute(
                      'aria-label',
                      'Chọn ' + item.name + ' · ' + item.variantLabel,
                    );
                }}
              >
                <CartItemRow
                  name={item.name}
                  href={ROUTES.PRODUCT_DETAIL(item.productId)}
                  variantLabel={item.variantLabel}
                  imageUrl={item.imageUrl}
                  quantity={item.quantity}
                  unitPrice={item.unitPrice}
                  originalUnitPrice={item.originalUnitPrice}
                  checked={item.selected}
                  className="[&_h4]:whitespace-normal! max-sm:[&>div:nth-child(3)]:basis-1/2"
                  onCheckChange={(checked) =>
                    cart.toggleSelect(item.key, checked)
                  }
                  onQuantityChange={(qty) => {
                    if (qty !== item.quantity) trackCta('quantity-change');
                    cart.updateQty(item.key, qty);
                  }}
                  onRemove={() => cart.removeItem(item.key)}
                />
              </li>
            ))}
          </ul>
          <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--color-brand-yellow-soft)] p-5 shadow-[var(--shadow-sticky-bottom)] sm:p-8">
            <div aria-live="polite">
              <p className="font-bold text-[var(--color-brand-brown)]">
                TỔNG CỘNG ({cart.selectedCount} sản phẩm):{' '}
                <span className="inline-block text-xl font-black text-[var(--color-sale)] sm:text-2xl">
                  {formatVnd(cart.selectedSubtotal)}
                </span>
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {cart.selectedCount
                  ? 'Tiết kiệm: ' + formatVnd(cart.selectedSavings)
                  : 'Chọn sản phẩm để tiếp tục.'}
              </p>
            </div>
            <FuwaButton
              variant="primary"
              size="lg"
              className="max-sm:w-full"
              disabled={!cart.selectedItems.length}
              onClick={() => {
                trackCta('place-order');
                router.push(ROUTES.CHECKOUT);
              }}
            >
              MUA HÀNG
            </FuwaButton>
          </div>
        </>
      )}
    </section>
  );
}
