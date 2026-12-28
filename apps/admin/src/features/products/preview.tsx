'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, type ProductInput } from './schema';

export function ProductImage({
  src,
  name,
}: {
  src: string | null;
  name: string;
}) {
  return (
    <div className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-sm bg-white">
      {src ? (
        <Image
          unoptimized
          src={src}
          alt={name}
          fill
          className="object-contain"
        />
      ) : (
        <ImageIcon
          aria-label="Chưa có ảnh"
          className="text-[var(--color-text-body)]"
        />
      )}
    </div>
  );
}

export function ProductPreview({
  product,
  image,
}: {
  product: ProductInput;
  image: string | null;
}) {
  const options = product.variants.filter((v) => v.available);
  const [choice, setChoice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const active = options[choice] ?? options[0];
  const combinedDetails = [
    product.ingredients && `Thành phần:\n${product.ingredients}`,
    product.instructions && `Hướng dẫn sử dụng:\n${product.instructions}`,
  ]
    .filter(Boolean)
    .join('\n\n');
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
        <ProductImage name={product.name} src={image} />
        <div className="space-y-6 py-4">
          <h2 className="text-3xl font-bold break-words text-primary lg:text-4xl">
            {product.name || 'Tên sản phẩm'}
          </h2>
          <p className="flex flex-wrap items-baseline gap-2.5 text-lg text-[var(--color-text-body)]">
            <span>Giá ·</span>
            <strong className="font-bold text-foreground">
              {money(active?.price ?? null)}
            </strong>
            {active?.original_price != null &&
              active.price != null &&
              active.original_price > active.price && (
                <span className="text-sm line-through opacity-70">
                  {money(active.original_price)}
                </span>
              )}
          </p>
          {(active?.volume || active?.scent) && (
            <p className="text-sm text-[var(--color-text-body)]">
              {[
                active.volume && `Dung tích: ${active.volume}`,
                active.scent && `Mùi hương: ${active.scent}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
          {product.description && (
            <p className="text-sm wrap-anywhere whitespace-pre-wrap text-[var(--color-text-body)]">
              {product.description}
            </p>
          )}
          {product.highlights && product.highlights.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--color-text-body)]">
              {product.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
          <div className="space-y-4">
            <p className="text-lg font-bold text-foreground">Dung tích</p>
            <div className="flex flex-wrap justify-center gap-3">
              {options.map((option, i) => {
                const selected = active === option;
                return (
                  <Button
                    type="button"
                    key={i}
                    aria-pressed={selected}
                    variant={selected ? 'default' : 'soft'}
                    className="min-w-40"
                    onClick={() => setChoice(i)}
                  >
                    {selected && <Check size={16} aria-hidden />}
                    {option.name}
                  </Button>
                );
              })}
              {!options.length && (
                <span className="text-sm text-[var(--color-text-body)]">
                  Chưa có tùy chọn đang bán.
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-5 text-base text-[var(--color-text-body)]">
            <span>Số lượng</span>
            <div className="inline-flex items-center gap-4">
              <button
                type="button"
                aria-label="Giảm số lượng"
                className="cursor-pointer px-2 py-1 text-lg font-medium text-[var(--color-text-body)] hover:text-foreground"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="min-w-6 text-center font-medium tabular-nums text-foreground">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Tăng số lượng"
                className="cursor-pointer px-2 py-1 text-lg font-medium text-[var(--color-text-body)] hover:text-foreground"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              >
                +
              </button>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 pt-2">
            <Button
              type="button"
              disabled
              className="min-w-52 bg-[var(--color-brand-yellow)] text-foreground disabled:opacity-100"
            >
              <ArrowRight size={17} aria-hidden />
              Mua ngay
            </Button>
          </div>
        </div>
      </div>
      <section className="admin-panel space-y-3">
        <h3 className="text-xl font-bold">Thành phần và hướng dẫn sử dụng</h3>
        <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-[var(--color-text-body)]">
          {combinedDetails || 'Chưa cập nhật'}
        </p>
      </section>
    </div>
  );
}
