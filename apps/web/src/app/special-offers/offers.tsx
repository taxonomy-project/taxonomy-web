'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import {
  ComboDealCard,
  formatVnd,
  FuwaButton,
  QuantityStepper,
} from '@taxonomy/ui';
import { slides } from '@/data/promotions';
import type { ComboDeal } from '@/data/types';
import { useBuyNow } from '@/features/checkout/use-buy-now';

export function OfferSlider() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  function move(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }
  return (
    <section
      aria-label="Ưu đãi theo combo"
      aria-roledescription="Trình chiếu"
      className="bg-[var(--color-brand-yellow-soft)]"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-10 lg:py-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-5" aria-live="polite">
            <p className="font-bold tracking-widest text-[var(--color-brand-green)]">
              ƯU ĐÃI FUWA3E
            </p>
            <h1 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-brown)] lg:text-5xl">
              {slide.title}
            </h1>
            <p className="text-3xl font-bold text-[var(--color-brand-green)]">
              {slide.price}
            </p>
            <p>Tặng ngay {slide.gift}</p>
            <a
              href={'#' + slide.id}
              className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] bg-[var(--color-brand-green)] px-6 font-bold text-white"
            >
              Chọn combo →
            </a>
          </div>
          <Image
            priority
            unoptimized
            src={slide.imageUrl}
            width={800}
            height={600}
            className="w-full rounded-[var(--radius-xl)]"
            alt=""
          />
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <FuwaButton
            variant="outline-green"
            aria-label="Ưu đãi trước"
            onClick={() => move(-1)}
          >
            ←
          </FuwaButton>
          <span className="font-semibold tabular-nums">
            {index + 1} / {slides.length}
          </span>
          <FuwaButton
            variant="outline-green"
            aria-label="Ưu đãi tiếp theo"
            onClick={() => move(1)}
          >
            →
          </FuwaButton>
        </div>
      </div>
    </section>
  );
}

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
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg space-y-5 overflow-y-auto rounded-[var(--radius-lg)] bg-[var(--color-bg-page)] p-6 text-inherit backdrop:bg-[var(--color-overlay)]"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[var(--color-brand-brown)]">
            {deal.title}
          </h2>
          <button
            type="button"
            className="size-11 text-2xl"
            aria-label="Đóng"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <fieldset className="space-y-3">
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
