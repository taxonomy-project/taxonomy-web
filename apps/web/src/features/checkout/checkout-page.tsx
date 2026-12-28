'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CartItemRow,
  FuwaButton,
  OrderSuccessModal,
  PillInput,
  PillTextarea,
  SectionHeading,
  formatVnd,
} from '@taxonomy/ui';
import type { OrderConfirmation, UserSession } from '@/data/types';
import { identityOf, sharedSession, finishJourney } from '../analytics/session';
import { PageTracking, track } from '../analytics/tracking';
import { useCart } from '@/features/cart/cart-context';
import { ROUTES } from '@/lib/routes';
import {
  dailyDiscount,
  checkoutProductIds,
  sameProductSet,
  discountFor,
  orderLines,
  shippingSchema,
  voucher,
} from './checkout';
import { placeOrder } from './place-order';

export function CheckoutPage({
  user,
  trackingEnabled,
}: {
  user: UserSession;
  trackingEnabled: boolean;
}) {
  const router = useRouter();
  const {
    hydrated,
    selectedItems,
    selectedSubtotal,
    selectedCount,
    completeOrder,
  } = useCart();
  const [receipt, setReceipt] = useState<OrderConfirmation>();
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [voucherError, setVoucherError] = useState('');
  const [saving, setSaving] = useState(false);
  const retry = useRef<{ signature: string; key: string } | null>(null);
  const submitted = useRef(false);
  const promotion = dailyDiscount(selectedItems);
  const voucherDiscount = applied
    ? discountFor(code, selectedSubtotal - promotion)
    : 0;
  const discount = promotion + voucherDiscount;
  const total = selectedSubtotal - discount;

  type Attempt = {
    identity: ReturnType<typeof identityOf>;
    attemptId: string;
    productId: string;
    products: string[];
    opening: Promise<void>;
    starting?: Promise<void>;
  };
  const attempt = useRef<Attempt | null>(null);
  const prepare = useCallback(async (products: string[]) => {
    const state = await sharedSession(products[0]);
    const previous = attempt.current;
    if (
      previous &&
      previous.attemptId === state.attemptId &&
      sameProductSet(previous.products, products)
    )
      return previous;
    const identity = identityOf(state);
    const attemptId = state.attemptId!;
    // Serialize updates so a slow request cannot restore an older cart.
    const opening = Promise.resolve(previous?.opening).then(() =>
      track(
        {
          name: 'order_form_opened',
          attemptId,
          productId: products[0],
          checkoutProducts: products,
        },
        identity,
      ),
    );
    const current: Attempt = {
      identity,
      attemptId,
      productId: state.first!,
      products,
      opening,
      starting:
        previous?.attemptId === attemptId ? previous?.starting : undefined,
    };
    attempt.current = current;
    return current;
  }, []);
  useEffect(() => {
    if (
      !trackingEnabled ||
      !hydrated ||
      receipt ||
      saving ||
      !selectedItems.length
    )
      return;
    void prepare(checkoutProductIds(selectedItems));
  }, [trackingEnabled, hydrated, selectedItems, receipt, saving, prepare]);

  function firstInput(event: FormEvent<HTMLElement>) {
    const input = event.target;
    if (
      !trackingEnabled ||
      !selectedItems.length ||
      !(
        input instanceof HTMLInputElement ||
        input instanceof HTMLTextAreaElement
      ) ||
      !input.value.trim()
    )
      return;
    void prepare(checkoutProductIds(selectedItems)).then((current) => {
      current.starting ??= current.opening.then(() =>
        track(
          {
            name: 'order_form_started',
            productId: current.productId,
            attemptId: current.attemptId,
          },
          current.identity,
        ),
      );
    });
  }

  function applyVoucher() {
    const valid = code.trim().toUpperCase() === voucher.code;
    setApplied(valid);
    setVoucherError(valid ? '' : 'Mã giảm giá không hợp lệ.');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted.current || !selectedItems.length) return;
    if (trackingEnabled)
      void track({ name: 'cta_clicked', ctaId: 'place-order' });
    setError('');
    const parsed = shippingSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      const field = event.currentTarget.elements.namedItem(
        String(parsed.error.issues[0].path[0]),
      );
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    if (code.trim() && !applied) {
      setVoucherError('Hãy áp dụng mã hoặc xóa mã trước khi đặt hàng.');
      return;
    }
    submitted.current = true;
    setSaving(true);
    try {
      const items = orderLines(selectedItems);
      if (items.some((item) => item.quantity > 99)) {
        setError(
          'Mỗi biến thể được đặt tối đa 99 sản phẩm. Vui lòng sửa giỏ hàng.',
        );
        return;
      }
      const payload = {
        customer: parsed.data,
        userId: user.id,
        items,
        total,
        voucherCode: applied ? voucher.code : undefined,
      };
      const signature = JSON.stringify(payload);
      if (retry.current?.signature !== signature)
        retry.current = { signature, key: crypto.randomUUID() };
      const current = trackingEnabled
        ? await prepare(checkoutProductIds(selectedItems))
        : null;
      if (current) {
        // A slow analytics endpoint must not block a purchase indefinitely.
        await Promise.race([
          Promise.all([current.starting, current.opening]),
          new Promise((resolve) => setTimeout(resolve, 1500)),
        ]);
      }
      const result = await placeOrder(
        { ...payload, requestKey: retry.current.key },
        current
          ? { ...current.identity, attemptId: current.attemptId }
          : undefined,
      );
      if ('error' in result) {
        setError(result.error);
        return;
      }
      if (current) void finishJourney(current.attemptId);
      setReceipt(result.receipt);
      completeOrder(selectedItems);
    } catch {
      setError(
        'Chưa thể xác nhận đơn. Giỏ hàng vẫn được giữ nguyên. Vui lòng thử lại.',
      );
    } finally {
      submitted.current = false;
      setSaving(false);
    }
  }

  if (receipt)
    return (
      <dialog
        aria-label="Đặt hàng thành công"
        ref={(node) => {
          if (node && !node.open) node.showModal();
        }}
        onCancel={() => router.replace(ROUTES.CART)}
        className="m-auto max-h-[90dvh] overflow-y-auto overscroll-contain text-inherit w-[calc(100%-2rem)] max-w-[760px] rounded-[var(--radius-xl)] bg-transparent backdrop:bg-[var(--color-overlay)]"
      >
        <OrderSuccessModal
          presentation="inline"
          open
          orderCode={receipt.orderCode}
          subtitle={
            'Đã nhận đơn gồm ' +
            receipt.itemCount +
            ' sản phẩm · ' +
            formatVnd(receipt.total)
          }
          onAction={() => router.replace(ROUTES.HOME)}
        />
      </dialog>
    );
  if (!hydrated)
    return (
      <p className="p-12 text-center" role="status">
        Đang tải đơn hàng…
      </p>
    );
  if (!selectedItems.length)
    return (
      <section className="space-y-6 px-4 py-20 text-center">
        <SectionHeading
          title="Chưa có sản phẩm để đặt hàng"
          subtitle="Hãy chọn sản phẩm trong giỏ hàng trước khi tiếp tục."
        />
        <FuwaButton
          variant="solid-green"
          onClick={() => router.replace(ROUTES.CART)}
        >
          Về giỏ hàng
        </FuwaButton>
      </section>
    );
  return (
    <form
      noValidate
      onSubmit={submit}
      className="mx-auto grid max-w-[var(--container-max)] items-start gap-10 px-[var(--container-pad)] py-12 lg:grid-cols-2 lg:gap-16"
    >
      {trackingEnabled && <PageTracking page="checkout" />}
      <section onInput={firstInput} className="min-w-0 space-y-5">
        <SectionHeading variant="accent-bar" title="Thông tin đặt hàng" />
        <PillInput
          required
          label="Họ và tên"
          id="fullName"
          name="fullName"
          autoComplete="name"
          defaultValue={user.fullName ?? ''}
          maxLength={120}
        />
        <PillInput
          required
          label="Số điện thoại"
          type="tel"
          id="phone"
          name="phone"
          autoComplete="tel"
          defaultValue={user.phone ?? ''}
        />
        <PillInput
          required
          label="Email"
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          defaultValue={user.email}
        />
        <PillInput
          required
          label="Địa chỉ nhận hàng"
          placeholder="Số nhà, đường, phường/xã, tỉnh/thành"
          id="address"
          name="address"
          autoComplete="street-address"
          maxLength={300}
        />
        <PillTextarea
          label="Ghi chú cho shop/ shipper"
          id="note"
          name="note"
          maxLength={500}
        />
        <p className="font-semibold">Thanh toán khi nhận hàng (COD)</p>
      </section>
      <section className="min-w-0 space-y-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] p-4 sm:p-8">
        <SectionHeading variant="accent-bar" title="Đơn hàng của bạn" />
        {selectedItems.map((item) => (
          <CartItemRow
            key={item.key}
            mode="checkout"
            name={item.name}
            href={ROUTES.PRODUCT_DETAIL(item.productId)}
            variantLabel={item.variantLabel}
            imageUrl={item.imageUrl}
            quantity={item.quantity}
            unitPrice={item.unitPrice}
            originalUnitPrice={item.originalUnitPrice}
            className="[&_h4]:whitespace-normal!"
          />
        ))}
        <Link
          className="inline-block text-sm font-semibold underline"
          href={ROUTES.CART}
        >
          Sửa giỏ hàng
        </Link>
        <div>
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-40 flex-1">
              <PillInput
                id="voucher"
                label="Sử dụng mã giảm giá"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setApplied(false);
                  setVoucherError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    applyVoucher();
                  }
                }}
              />
            </div>
            <FuwaButton
              size="lg"
              variant="outline-green"
              onClick={applyVoucher}
            >
              Áp dụng
            </FuwaButton>
          </div>
          <p
            role="status"
            className="mt-2 text-sm text-[var(--color-brand-green)]"
          >
            {applied
              ? 'Đã áp dụng ' + voucher.code
              : 'Mã ' + voucher.code + ' · ' + voucher.label}
          </p>
          {voucherError && (
            <p
              role="alert"
              className="mt-1 text-sm font-semibold text-[var(--color-brand-brown)]"
            >
              {voucherError}
            </p>
          )}
        </div>
        <dl className="space-y-3" aria-live="polite">
          <div className="flex justify-between gap-2">
            <dt>Tạm tính ({selectedCount} sản phẩm)</dt>
            <dd>{formatVnd(selectedSubtotal)}</dd>
          </div>
          {promotion > 0 && (
            <div className="flex justify-between gap-2">
              <dt>Vệ sinh hàng ngày · Giảm 15%</dt>
              <dd>−{formatVnd(promotion)}</dd>
            </div>
          )}
          <div className="flex justify-between gap-2">
            <dt>Mã giảm giá</dt>
            <dd>−{formatVnd(voucherDiscount)}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-4 text-xl font-extrabold text-[var(--color-brand-brown)]">
            <dt>TỔNG THANH TOÁN:</dt>
            <dd className="text-[var(--color-sale)]">{formatVnd(total)}</dd>
          </div>
        </dl>
        <p className="text-sm">
          Đơn hàng được thanh toán khi nhận hàng. Vui lòng kiểm tra thông tin
          trước khi đặt.
        </p>
        {error && (
          <p
            role="alert"
            className="font-semibold text-[var(--color-brand-brown)]"
          >
            {error}
          </p>
        )}
        <FuwaButton
          variant="primary"
          size="lg"
          fullWidth
          type="submit"
          disabled={saving}
        >
          {saving ? 'Đang lưu…' : 'ĐẶT NGAY'}
        </FuwaButton>
      </section>
    </form>
  );
}
