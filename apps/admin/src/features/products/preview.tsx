'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { money, type ProductInput } from './schema';

export function ProductImage({
  src,
  name,
}: {
  src: string | null;
  name: string;
}) {
  return (
    <div className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-xl bg-white">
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
  const active = options[choice] ?? options[0];
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <ProductImage name={product.name} src={image} />
        <div className="space-y-5 py-4">
          <h2 className="text-3xl font-bold break-words text-primary">
            {product.name || 'Tên sản phẩm'}
          </h2>
          <p className="text-2xl font-bold">{money(active?.price ?? null)}</p>
          <p className="wrap-anywhere whitespace-pre-wrap">
            {product.description}
          </p>
          <p className="font-semibold">Dung tích</p>
          <div className="flex flex-wrap gap-2">
            {options.map((option, i) => (
              <Button
                type="button"
                key={i}
                aria-pressed={active === option}
                variant={active === option ? 'default' : 'outline'}
                onClick={() => setChoice(i)}
              >
                {option.name}
              </Button>
            ))}
            {!options.length && 'Chưa có tùy chọn đang bán.'}
          </div>
          <label className="flex items-center gap-3">
            Số lượng
            <Input
              className="w-20"
              type="number"
              defaultValue={1}
              min={1}
              max={99}
            />
          </label>
          <Button
            type="button"
            disabled
            className="bg-[var(--color-brand-yellow)] text-[var(--color-brand-brown)] disabled:opacity-100"
          >
            Mua ngay
          </Button>
          <p className="text-sm">Bản xem trước không tạo đơn hàng.</p>
        </div>
      </div>
      {[
        ['Thành phần', product.ingredients],
        ['Hướng dẫn sử dụng', product.instructions],
      ].map(([title, body]) => (
        <section key={title} className="admin-panel">
          <h3 className="mb-3 text-lg font-semibold">{title}</h3>
          <p className="wrap-anywhere whitespace-pre-wrap">
            {body || 'Chưa cập nhật'}
          </p>
        </section>
      ))}
    </div>
  );
}
