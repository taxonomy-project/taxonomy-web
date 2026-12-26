'use client';
import { useRef, useState } from 'react';
import {
  ComboDealCard,
  formatVnd,
  FuwaButton,
  QuantityStepper,
} from '@taxonomy/ui';
import type { ComboDeal } from '@/data/types';
import { useBuyNow } from './use-buy-now';

export function ComboPicker({ deal }: { deal: ComboDeal }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [option, setOption] = useState<'optionA' | 'optionB'>('optionA');
  const [quantity, setQuantity] = useState(1);
  const buyNow = useBuyNow();
  function purchase() {
    dialog.current?.close();
    buyNow({
      productId: deal.id,
      slug: deal.slug,
      kind: 'combo',
      name: deal.title,
      variantId: option,
      variantLabel: deal[option],
      quantity,
      unitPrice: deal.price,
      originalUnitPrice: deal.originalPrice,
      imageUrl: deal.imageUrl,
    });
  }
  return (
    <div id={deal.id} className="min-w-0 scroll-mt-24">
      <ComboDealCard
        {...deal}
        className="h-full"
        onBuyClick={() => dialog.current?.showModal()}
      />
      <dialog
        ref={dialog}
        aria-label={'Chọn ' + deal.title}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg space-y-5 overflow-y-auto overscroll-contain [overflow-wrap:anywhere] rounded-[var(--radius-lg)] bg-[var(--color-bg-page)] p-4 sm:p-6 text-inherit backdrop:bg-[var(--color-overlay)]"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[var(--color-brand-brown)]">
            {deal.title}
          </h2>
          <button
            type="button"
            className="size-11 shrink-0 text-2xl"
            aria-label="Đóng"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <fieldset className="min-w-0 space-y-3">
          <legend className="mb-2 font-bold">Chọn bộ sản phẩm</legend>
          {(['optionA', 'optionB'] as const).map((key) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] p-4 has-checked:border-[var(--color-brand-green)] has-checked:bg-[var(--color-brand-green-tint)]"
            >
              <input
                type="radio"
                className="size-5 shrink-0 accent-[var(--color-brand-green)]"
                name={deal.id}
                checked={option === key}
                onChange={() => setOption(key)}
              />
              {deal[key]}
            </label>
          ))}
        </fieldset>
        <p className="text-sm">Tặng {deal.giftText}</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <QuantityStepper
            tone="outline"
            value={quantity}
            onChange={setQuantity}
          />
          <p className="text-xl font-bold" aria-live="polite">
            {formatVnd(deal.price * quantity)}
          </p>
        </div>
        <FuwaButton fullWidth variant="solid-green" onClick={purchase}>
          Mua ngay
        </FuwaButton>
      </dialog>
    </div>
  );
}
