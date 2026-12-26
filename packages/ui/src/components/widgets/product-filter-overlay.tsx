'use client';

import { cn } from '../../utils';
import { FuwaCheckbox } from '../controls/form-controls';

export interface FilterOption {
  code: string;
  label: string;
  count: number;
}

export interface FilterGroup {
  heading: string;
  options: FilterOption[];
}

export const DEFAULT_FUNCTION_GROUPS: FilterGroup[] = [
  {
    heading: 'Vệ sinh nhà cửa',
    options: [
      { code: 'FNC-01', label: 'Lau sàn & bề mặt', count: 3 },
      { code: 'FNC-02', label: 'Vệ sinh nhà tắm', count: 1 },
    ],
  },
  {
    heading: 'Vệ sinh nhà bếp',
    options: [
      { code: 'FNC-03', label: 'Rửa chén thủ công', count: 1 },
      { code: 'FNC-04', label: 'Dùng cho máy rửa chén', count: 3 },
      { code: 'FNC-05', label: 'Rửa thực phẩm', count: 1 },
    ],
  },
  {
    heading: 'Vệ sinh hàng ngày',
    options: [
      { code: 'FNC-06', label: 'Giặt giũ', count: 3 },
      { code: 'FNC-07', label: 'Vệ sinh cá nhân', count: 2 },
    ],
  },
];

export const DEFAULT_PRICE_OPTIONS: FilterOption[] = [
  { code: 'PRC-01', label: 'Dưới 50.000đ', count: 7 },
  { code: 'PRC-02', label: '50.000đ – dưới 100.000đ', count: 2 },
  { code: 'PRC-03', label: '100.000đ – dưới 150.000đ', count: 3 },
  { code: 'PRC-04', label: 'Từ 150.000đ trở lên', count: 2 },
];

export interface ProductFilterOverlayProps {
  open?: boolean;
  presentation?: 'modal' | 'inline';
  selectedFunctions: string[];
  selectedPrices: string[];
  functionGroups?: FilterGroup[];
  priceOptions?: FilterOption[];
  onToggleFunction: (code: string) => void;
  onTogglePrice: (code: string) => void;
  onClearAll: () => void;
  onApply: () => void;
  onClose?: () => void;
  className?: string;
}

export function ProductFilterOverlay({
  open = true,
  presentation = 'modal',
  selectedFunctions,
  selectedPrices,
  functionGroups = DEFAULT_FUNCTION_GROUPS,
  priceOptions = DEFAULT_PRICE_OPTIONS,
  onToggleFunction,
  onTogglePrice,
  onClearAll,
  onApply,
  onClose,
  className,
}: ProductFilterOverlayProps) {
  if (presentation === 'modal' && !open) return null;

  const totalSelected = selectedFunctions.length + selectedPrices.length;

  const panel = (
    <div
      className={cn(
        'flex w-full min-w-0 [overflow-wrap:anywhere] max-w-[490px] flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 sm:p-6',
        className,
      )}
      style={{ boxShadow: 'var(--shadow-popover)' }}
    >
      {/* 01 Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-xl font-bold text-[var(--color-text-strong)] sm:text-2xl">
            Bộ lọc sản phẩm
          </h3>
          {totalSelected > 0 && (
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--color-brand-green)] px-2 text-xs font-bold text-white">
              {totalSelected}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bộ lọc"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-green-tint)] text-2xl font-medium text-[var(--color-text-strong)] transition hover:bg-[var(--color-brand-green)] hover:text-white"
        >
          ×
        </button>
      </div>

      <hr className="border-[var(--color-border-subtle)]" />

      {/* 02 Filter Groups */}
      <div className="space-y-4">
        {functionGroups.length > 0 && (
          <>
            <div className="space-y-3">
              <h4 className="text-lg font-bold text-[var(--color-brand-green)]">
                Công dụng
              </h4>
              {functionGroups.map((group) => (
                <div key={group.heading} className="space-y-1.5">
                  <p className="text-xs font-bold tracking-wide text-[var(--color-text-secondary)] uppercase">
                    {group.heading}
                  </p>
                  <div className="space-y-1">
                    {group.options.map((opt) => {
                      const checked = selectedFunctions.includes(opt.code);
                      return (
                        <div
                          key={opt.code}
                          className="flex items-center justify-between rounded px-1.5 py-1 transition hover:bg-[var(--color-brand-green-tint)]"
                        >
                          <FuwaCheckbox
                            checked={checked}
                            onChange={() => onToggleFunction(opt.code)}
                            label={opt.label}
                            tone="green"
                          />
                          <span className="text-xs font-medium text-[var(--color-text-secondary)] tabular-nums">
                            {opt.count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <hr className="border-[var(--color-border-subtle)]" />
          </>
        )}
        <div className="space-y-2.5">
          <h4 className="text-lg font-bold text-[var(--color-brand-green)]">
            Khoảng giá
          </h4>
          <div className="space-y-1">
            {priceOptions.map((opt) => {
              const checked = selectedPrices.includes(opt.code);
              return (
                <div
                  key={opt.code}
                  className="flex items-center justify-between rounded px-1.5 py-1 transition hover:bg-[var(--color-brand-green-tint)]"
                >
                  <FuwaCheckbox
                    checked={checked}
                    onChange={() => onTogglePrice(opt.code)}
                    label={opt.label}
                    tone="green"
                  />
                  <span className="text-xs font-medium text-[var(--color-text-secondary)] tabular-nums">
                    {opt.count}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-xs font-medium text-[var(--color-text-secondary)]">
            Tính theo giá thấp nhất của biến thể đang bán
          </p>
        </div>
      </div>

      <hr className="border-[var(--color-border-subtle)]" />

      {/* 03 Footer Actions */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onClearAll}
          className="min-h-12 min-w-24 py-2 flex-1 cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-brand-green)] bg-white px-2 text-sm font-semibold text-[var(--color-brand-green)] transition hover:bg-[var(--color-brand-green-tint)] sm:text-base"
        >
          Xóa tất cả
        </button>
        <button
          type="button"
          onClick={onApply}
          className="min-h-12 min-w-24 py-2 flex-[1.7] cursor-pointer rounded-[var(--radius-md)] bg-[var(--color-brand-green)] px-2 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-green-hover)] sm:text-base"
        >
          Áp dụng bộ lọc
        </button>
      </div>
    </div>
  );

  if (presentation === 'inline') return panel;

  return (
    <dialog
      ref={(node) => {
        if (node && !node.open) node.showModal();
      }}
      aria-label={'Bộ lọc sản phẩm'}
      onCancel={onClose}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[490px] overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] bg-transparent text-inherit backdrop:bg-[var(--color-overlay)]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      {panel}
    </dialog>
  );
}
