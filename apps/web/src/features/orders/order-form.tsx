'use client';

import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { maximumQuantity, orderInput } from '@taxonomy/shared';
import type { OrderInput, ProductVariant } from '@taxonomy/shared';
import { getIdentity, track } from '@/features/analytics/tracking';
import { submitOrder } from './actions';

const inputClass =
  'w-full rounded-md border border-[var(--color-brand-green)]/30 bg-white px-3 py-2';
const buttonClass =
  'rounded-md bg-[var(--color-brand-green)] px-4 py-2.5 font-semibold text-white hover:bg-[var(--color-brand-green-hover)] disabled:opacity-60';
const fields = [
  {
    key: 'name',
    label: 'Họ tên',
    limit: 120,
    autoComplete: 'name',
    type: 'text',
  },
  {
    key: 'phone',
    label: 'Số điện thoại',
    limit: 10,
    autoComplete: 'tel',
    type: 'tel',
  },
  {
    key: 'email',
    label: 'Email (không bắt buộc)',
    limit: 254,
    autoComplete: 'email',
    type: 'email',
  },
  {
    key: 'address',
    label: 'Địa chỉ giao hàng',
    limit: 300,
    autoComplete: 'street-address',
    type: 'text',
  },
] as const;

export function OrderForm({
  productId,
  variants,
  trackingEnabled,
}: {
  productId: string;
  variants: ProductVariant[];
  trackingEnabled: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const [orderId, setOrderId] = useState<string>();
  const attemptId = useRef<string | null>(null);
  const opening = useRef<Promise<void> | null>(null);
  const starting = useRef<Promise<void> | null>(null);
  const submitting = useRef(false);
  const {
    register,
    setValue,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderInput>({
    resolver: zodResolver(orderInput),
    defaultValues: {
      productId,
      variantId: variants[0]?.id ?? '',
      quantity: 1,
      name: '',
      phone: '',
      email: '',
      address: '',
      note: '',
    },
  });

  function openForm() {
    if (attemptId.current) return;
    const id = crypto.randomUUID();
    attemptId.current = id;
    setValue('idempotencyKey', id);
    setOpened(true);
    if (trackingEnabled)
      opening.current = track({
        name: 'order_form_opened',
        productId,
        attemptId: id,
      });
    requestAnimationFrame(() => document.getElementById('order-name')?.focus());
  }

  function recordFirstInput(value: string) {
    const id = attemptId.current;
    if (!trackingEnabled || !id || starting.current || value.trim() === '')
      return;
    starting.current = Promise.resolve(opening.current).then(() =>
      track({ name: 'order_form_started', productId, attemptId: id }),
    );
  }

  async function saveOrder(values: OrderInput) {
    if (submitting.current) return;
    submitting.current = true;
    try {
      if (trackingEnabled) {
        await Promise.race([
          starting.current ?? opening.current,
          new Promise((resolve) => setTimeout(resolve, 800)),
        ]);
      }
      const analytics =
        trackingEnabled && attemptId.current
          ? { ...getIdentity(), attemptId: attemptId.current }
          : undefined;
      const result = await submitOrder(values, analytics);
      if (result.id) setOrderId(result.id);
      else setError('root', { message: result.error });
    } catch {
      setError('root', { message: 'Kết nối bị gián đoạn. Hãy thử lại.' });
    } finally {
      submitting.current = false;
    }
  }

  if (orderId)
    return (
      <section
        role="status"
        className="rounded-xl bg-[var(--color-brand-yellow-soft)] p-6"
      >
        <h2 className="text-xl font-semibold">Đã nhận đăng ký</h2>
        <p className="mt-2 break-all text-sm">Mã đăng ký {orderId}</p>
      </section>
    );

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(saveOrder)(event);
      }}
      noValidate
      className="space-y-4 rounded-xl border border-[var(--color-brand-green)]/15 bg-white p-5 sm:p-7"
    >
      <h2 className="text-xl font-semibold">Đăng ký sản phẩm</h2>
      <input type="hidden" {...register('productId')} />
      <input type="hidden" {...register('idempotencyKey')} />
      <label className="block space-y-1.5">
        <span>Phiên bản</span>
        <select
          className={inputClass}
          aria-invalid={!!errors.variantId}
          {...register('variantId')}
        >
          {variants.map((variant) => (
            <option key={variant.id} value={variant.id}>
              {variant.name}
            </option>
          ))}
        </select>
      </label>
      {errors.variantId && <p role="alert">Hãy chọn phiên bản.</p>}
      <label className="block space-y-1.5">
        <span>Số lượng</span>
        <input
          type="number"
          min={1}
          max={maximumQuantity}
          step={1}
          className={inputClass}
          aria-invalid={!!errors.quantity}
          aria-describedby={
            errors.quantity ? 'order-quantity-error' : undefined
          }
          {...register('quantity', { valueAsNumber: true })}
        />
      </label>
      {errors.quantity && (
        <p
          id="order-quantity-error"
          role="alert"
          className="text-sm text-[var(--color-error)]"
        >
          Nhập số nguyên từ 1 đến {maximumQuantity}.
        </p>
      )}
      {opened ? (
        <fieldset
          disabled={isSubmitting}
          className="space-y-4"
          onChange={(event) => {
            const input = event.target;
            if (
              input instanceof HTMLInputElement ||
              input instanceof HTMLTextAreaElement
            )
              recordFirstInput(input.value);
          }}
        >
          <legend className="mb-3 font-medium">Thông tin liên hệ</legend>
          {fields.map(({ key, label, limit, autoComplete, type }) => (
            <div key={key} className="space-y-1.5">
              <label htmlFor={'order-' + key}>{label}</label>
              <input
                id={'order-' + key}
                type={type}
                autoComplete={autoComplete}
                maxLength={limit}
                className={inputClass}
                required={key !== 'email'}
                aria-invalid={!!errors[key]}
                aria-describedby={errors[key] ? 'error-' + key : undefined}
                {...register(key)}
              />
              {errors[key] && (
                <p
                  id={'error-' + key}
                  role="alert"
                  className="text-sm text-[var(--color-error)]"
                >
                  {errors[key].message}
                </p>
              )}
            </div>
          ))}
          <label className="block space-y-1.5">
            <span>Ghi chú (không bắt buộc)</span>
            <textarea
              className={inputClass}
              rows={3}
              maxLength={500}
              {...register('note')}
            />
          </label>
          {errors.note && (
            <p role="alert" className="text-sm text-[var(--color-error)]">
              {errors.note.message}
            </p>
          )}
          {errors.root && (
            <p role="alert" className="text-sm text-[var(--color-error)]">
              {errors.root.message}
            </p>
          )}
          <button type="submit" className={buttonClass}>
            {isSubmitting ? 'Đang gửi…' : 'Gửi đăng ký'}
          </button>
        </fieldset>
      ) : (
        <button type="button" className={buttonClass} onClick={openForm}>
          Mở biểu mẫu đăng ký
        </button>
      )}
    </form>
  );
}
