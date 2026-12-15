'use client';

import { cn } from '../../utils';

export interface ProductInfoTab {
  key: string;
  label: string;
}

export const DEFAULT_PDP_TABS: ProductInfoTab[] = [
  { key: 'info', label: 'Thông tin sản phẩm' },
  { key: 'ingredients', label: 'Thành phần' },
  { key: 'usage', label: 'Hướng dẫn sử dụng' },
  { key: 'reviews', label: 'Đánh giá' },
  { key: 'faq', label: 'Hỏi đáp' },
];

export interface ProductInfoTabBarProps {
  tabs?: ProductInfoTab[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}

export function ProductInfoTabBar({
  tabs = DEFAULT_PDP_TABS,
  activeKey,
  onChange,
  className,
}: ProductInfoTabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Thông tin chi tiết sản phẩm"
      className={cn(
        'w-full overflow-x-auto rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)]',
        className,
      )}
    >
      <div className="mx-auto flex min-w-max max-w-[var(--container-max)] items-stretch justify-between px-4 sm:px-8">
        {tabs.map((tab) => {
          const active = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onChange(tab.key)}
              className={cn(
                'relative cursor-pointer px-4 py-4 text-sm whitespace-nowrap transition sm:px-6 sm:text-base',
                active
                  ? 'font-semibold text-[var(--color-brand-green)] after:absolute after:right-3 after:bottom-0 after:left-3 after:h-[3px] after:rounded-full after:bg-[var(--color-brand-green)]'
                  : 'font-normal text-[var(--color-text-body)] hover:text-[var(--color-brand-green)]',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
