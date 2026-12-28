'use client';

import { cn } from '../../utils';

export interface SubNavItem {
  key: string;
  label: string;
  href?: string;
}

export type SubNavTone = 'subtle' | 'yellow-soft' | 'transparent' | 'muted';

export interface SubNavBarProps {
  items: SubNavItem[];
  activeKey?: string;
  tone?: SubNavTone;
  onSelect?: (key: string) => void;
  className?: string;
}

const TONE_CLASSES: Record<SubNavTone, string> = {
  subtle: 'bg-[var(--color-bg-subtle)]',
  'yellow-soft': 'bg-[var(--color-brand-yellow-soft)]',
  transparent: 'bg-transparent border-b border-[var(--color-border-subtle)]',
  muted: 'bg-[var(--color-bg-muted)]',
};

export function SubNavBar({
  items,
  activeKey,
  tone = 'subtle',
  onSelect,
  className,
}: SubNavBarProps) {
  return (
    <nav
      aria-label="Điều hướng phụ"
      className={cn('w-full', TONE_CLASSES[tone], className)}
    >
      <div className="mx-auto max-w-[var(--container-max)] overflow-x-auto px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex w-max items-center gap-6 sm:gap-10">
          {items.map((item) => {
            const isActive = item.key === activeKey;
            const sharedClass = cn(
              'relative shrink-0 pb-1 text-sm font-bold whitespace-nowrap transition-colors sm:text-base',
              isActive
                ? 'text-[var(--color-brand-green)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-[var(--color-brand-green)]'
                : 'text-[var(--color-text-body)] hover:text-[var(--color-brand-green)]',
            );

            if (item.href && !onSelect) {
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={sharedClass}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelect?.(item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={sharedClass}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
