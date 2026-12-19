'use client';

import { useState } from 'react';
import type { PolicyFaqItem } from '@/data/types';

export function FaqAccordion({ faqs }: { faqs: PolicyFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[var(--color-brand-green-tint)]/60 sm:px-6 sm:py-5"
            >
              <span className="text-base font-bold text-[var(--color-brand-brown)] sm:text-lg">
                {idx + 1}. {faq.question}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-yellow-soft)] text-lg font-extrabold text-[var(--color-brand-green)]"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-[var(--color-border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text-body)] sm:px-6 sm:py-5 sm:text-base">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
