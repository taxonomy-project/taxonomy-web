'use client';
import { normalizeSearchText } from '@/lib/normalize-search-text';
import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  DEFAULT_FUNCTION_GROUPS,
  DEFAULT_PRICE_OPTIONS,
  FuwaButton,
  ProductFilterOverlay,
} from '@taxonomy/ui';
import type { CatalogProduct as Product } from './model';
import { cheapest, priceRange } from './product-choices';
import { ProductGrid } from './product-grid';

function toggle(values: string[], code: string) {
  return values.includes(code)
    ? values.filter((x) => x !== code)
    : [...values, code];
}

const ALL_FUNC_OPTIONS = DEFAULT_FUNCTION_GROUPS.flatMap((g) => g.options);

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

  const appliedFuncs = ALL_FUNC_OPTIONS.filter(({ code }) =>
    params
      .getAll('func')
      .flatMap((v) => v.split(','))
      .includes(code),
  );
  const appliedPrices = DEFAULT_PRICE_OPTIONS.filter(({ code }) =>
    params
      .getAll('price')
      .flatMap((v) => v.split(','))
      .includes(code),
  );
  const selectedFuncs = appliedFuncs.map((o) => o.code);
  const selectedPrices = appliedPrices.map((o) => o.code);

  const [draftFuncs, setDraftFuncs] = useState<string[]>([]);
  const [draftPrices, setDraftPrices] = useState<string[]>([]);

  function matchPrice(product: Product, code: string) {
    const variant = cheapest(product);
    return !!variant && priceRange(variant.price) === code;
  }
  function matchFunc(product: Product, code: string) {
    return (product.functionCodes ?? []).includes(
      code as Product['functionCodes'][number],
    );
  }

  const term = params.get('q')?.trim().slice(0, 100);
  const keyword = normalizeSearchText(term ?? '');
  const tokens = keyword.split(/\s+/).filter(Boolean);
  const matches = tokens.length
    ? products.filter((p) => {
        const haystack = normalizeSearchText(
          [p.name, p.categoryLabel, ...p.variants.map((v) => v.label)].join(
            ' ',
          ),
        );
        return tokens.every((token) => haystack.includes(token));
      })
    : products;

  const visible = matches.filter((product) => {
    const okFunc =
      !selectedFuncs.length ||
      selectedFuncs.some((code) => matchFunc(product, code));
    const okPrice =
      !selectedPrices.length ||
      selectedPrices.some((code) => matchPrice(product, code));
    return okFunc && okPrice;
  });

  function apply(funcs: string[], prices: string[]) {
    const query = new URLSearchParams(params);
    query.delete('func');
    query.delete('price');
    for (const code of funcs) query.append('func', code);
    for (const code of prices) query.append('price', code);
    router.push(query.size ? path + '?' + query : path, { scroll: false });
    dialog.current?.close();
  }

  const totalFilters = selectedFuncs.length + selectedPrices.length;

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
            setDraftFuncs(selectedFuncs);
            setDraftPrices(selectedPrices);
            dialog.current?.showModal();
          }}
        >
          Bộ lọc {totalFilters > 0 ? '(' + totalFilters + ')' : ''}
        </FuwaButton>
      </div>
      {term && (
        <button
          className="mb-5 max-w-full wrap-anywhere text-left font-semibold underline"
          onClick={() => {
            const query = new URLSearchParams(params);
            query.delete('q');
            router.push(query.size ? path + '?' + query : path);
          }}
        >
          Bỏ tìm kiếm “{term}” ×
        </button>
      )}
      {totalFilters > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {appliedFuncs.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              className="rounded-[var(--radius-pill)] bg-[var(--color-brand-yellow-soft)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-brown)]"
              onClick={() => apply(toggle(selectedFuncs, code), selectedPrices)}
              aria-label={'Bỏ lọc ' + label}
            >
              {label} ×
            </button>
          ))}
          {appliedPrices.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              className="rounded-[var(--radius-pill)] bg-[var(--color-brand-green-tint)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-green)]"
              onClick={() => apply(selectedFuncs, toggle(selectedPrices, code))}
              aria-label={'Bỏ lọc ' + label}
            >
              {label} ×
            </button>
          ))}
          <button
            type="button"
            className="p-2 text-sm font-semibold underline"
            onClick={() => apply([], [])}
          >
            Xóa tất cả
          </button>
        </div>
      )}
      {visible.length ? (
        <>
          <h2 className="sr-only">Danh sách sản phẩm</h2>
          <ProductGrid key={params.toString()} products={visible} horizontal />
        </>
      ) : (
        <div className="space-y-5 bg-[var(--color-bg-subtle)] px-4 py-16 text-center">
          <p>
            {!matches.length && term
              ? 'Không tìm thấy sản phẩm phù hợp.'
              : products.length
                ? 'Không có sản phẩm phù hợp với bộ lọc này.'
                : 'Chưa có sản phẩm đang bán.'}
          </p>
          {totalFilters > 0 && (
            <FuwaButton variant="solid-green" onClick={() => apply([], [])}>
              Xóa bộ lọc
            </FuwaButton>
          )}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label="Bộ lọc sản phẩm"
        className="fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[92dvh] w-full max-w-[490px] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)] rounded-t-[var(--radius-lg)] bg-transparent text-inherit backdrop:bg-[var(--color-overlay)] sm:inset-y-0 sm:my-auto sm:rounded-[var(--radius-lg)]"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <ProductFilterOverlay
          presentation="inline"
          className="max-sm:rounded-b-none! "
          selectedFunctions={draftFuncs}
          selectedPrices={draftPrices}
          functionGroups={DEFAULT_FUNCTION_GROUPS.map((group) => ({
            ...group,
            options: group.options.map((o) => ({
              ...o,
              count: matches.filter((p) => matchFunc(p, o.code)).length,
            })),
          }))}
          priceOptions={DEFAULT_PRICE_OPTIONS.map((o) => ({
            ...o,
            count: matches.filter((p) => matchPrice(p, o.code)).length,
          }))}
          onToggleFunction={(code) => setDraftFuncs(toggle(draftFuncs, code))}
          onTogglePrice={(code) => setDraftPrices(toggle(draftPrices, code))}
          onClearAll={() => {
            setDraftFuncs([]);
            setDraftPrices([]);
          }}
          onClose={() => dialog.current?.close()}
          onApply={() => apply(draftFuncs, draftPrices)}
        />
      </dialog>
    </section>
  );
}
