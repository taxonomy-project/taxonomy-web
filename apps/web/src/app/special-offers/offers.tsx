'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FuwaButton } from '@taxonomy/ui';
import { slides } from '@/data/promotions';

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
