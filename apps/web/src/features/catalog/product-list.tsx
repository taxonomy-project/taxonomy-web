'use client';
import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  DEFAULT_FUNCTION_GROUPS,
  DEFAULT_PRICE_OPTIONS,
  FuwaButton,
  ProductFilterOverlay,
} from '@taxonomy/ui';
import type { Product } from '@/data/types';
import { cheapest, priceRange } from './product-choices';
import { ProductGrid } from './product-grid';

const functions = DEFAULT_FUNCTION_GROUPS.flatMap((g) => g.options);
function toggle(values: string[], code: string) {
  return values.includes(code)
    ? values.filter((x) => x !== code)
    : [...values, code];
}

export function ProductList({
  products,
  title,
}: {
  products: Product[];
  title: string;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const applied = [...functions, ...DEFAULT_PRICE_OPTIONS].filter(({ code }) =>
    params
      .getAll(code.startsWith('FNC') ? 'func' : 'price')
      .flatMap((value) => value.split(','))
      .includes(code),
  );
  const selected = applied.map((o) => o.code);
  const [draft, setDraft] = useState<string[]>([]);
  const matchFunction = (p: Product, code: string) =>
    p.functionCodes.some((value) => value === code);
  const matchPrice = (p: Product, code: string) =>
    priceRange(cheapest(p).price) === code;
  const visible = products.filter((product) =>
    ['FNC', 'PRC'].every((prefix) => {
      const group = selected.filter((code) => code.startsWith(prefix));
      return (
        !group.length ||
        group.some((code) =>
          prefix === 'FNC'
            ? matchFunction(product, code)
            : matchPrice(product, code),
        )
      );
    }),
  );
  function apply(codes: string[]) {
    const query = new URLSearchParams(params);
    query.delete('func');
    query.delete('price');
    for (const code of codes)
      query.append(code.startsWith('FNC') ? 'func' : 'price', code);
    router.push(query.size ? path + '?' + query : path, { scroll: false });
    dialog.current?.close();
  }
  return (
    <section className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-10 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-brand-brown)] sm:text-3xl">
            {title}
          </h1>
          <p aria-live="polite" className="mt-2 text-sm">
            {visible.length} sản phẩm
          </p>
        </div>
        <FuwaButton
          variant="outline-green"
          aria-haspopup="dialog"
          onClick={() => {
            setDraft(selected);
            dialog.current?.showModal();
          }}
        >
          Bộ lọc {selected.length > 0 ? '(' + selected.length + ')' : ''}
        </FuwaButton>
      </div>
      {applied.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {applied.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              className="rounded-[var(--radius-pill)] bg-[var(--color-brand-green-tint)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-green)]"
              onClick={() => apply(toggle(selected, code))}
              aria-label={'Bỏ lọc ' + label}
            >
              {label} ×
            </button>
          ))}
          <button
            type="button"
            className="p-2 text-sm font-semibold underline"
            onClick={() => apply([])}
          >
            Xóa tất cả
          </button>
        </div>
      )}
      {visible.length ? (
        <ProductGrid key={params.toString()} products={visible} horizontal />
      ) : (
        <div className="space-y-5 bg-[var(--color-bg-subtle)] px-4 py-16 text-center">
          <p>Không có sản phẩm phù hợp với bộ lọc này.</p>
          <FuwaButton variant="solid-green" onClick={() => apply([])}>
            Xóa bộ lọc
          </FuwaButton>
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label="Bộ lọc sản phẩm"
        className="fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[92dvh] w-full max-w-[490px] overflow-y-auto rounded-t-[var(--radius-lg)] bg-transparent text-inherit backdrop:bg-[var(--color-overlay)] sm:inset-y-0 sm:my-auto sm:rounded-[var(--radius-lg)]"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <ProductFilterOverlay
          presentation="inline"
          className="max-sm:rounded-b-none! max-sm:p-4!"
          selectedFunctions={draft.filter((c) => c.startsWith('FNC'))}
          selectedPrices={draft.filter((c) => c.startsWith('PRC'))}
          functionGroups={DEFAULT_FUNCTION_GROUPS.map((group) => ({
            ...group,
            options: group.options.map((o) => ({
              ...o,
              count: products.filter((p) => matchFunction(p, o.code)).length,
            })),
          }))}
          priceOptions={DEFAULT_PRICE_OPTIONS.map((o) => ({
            ...o,
            count: products.filter((p) => matchPrice(p, o.code)).length,
          }))}
          onToggleFunction={(code) => setDraft(toggle(draft, code))}
          onTogglePrice={(code) => setDraft(toggle(draft, code))}
          onClearAll={() => setDraft([])}
          onClose={() => dialog.current?.close()}
          onApply={() => apply(draft)}
        />
      </dialog>
    </section>
  );
}
