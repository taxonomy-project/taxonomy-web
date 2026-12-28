'use client';

import { cn, formatVnd } from '../../utils';
import { PriceDisplay, QuantityStepper } from '../controls/ecommerce-controls';
import { FuwaCheckbox } from '../controls/form-controls';

export interface CartItemRowProps {
  mode?: 'cart' | 'checkout';
  name: string;
  href?: string;
  variantLabel?: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  checked?: boolean;
  imageUrl?: string;
  onCheckChange?: (checked: boolean) => void;
  onQuantityChange?: (nextQty: number) => void;
  onRemove?: () => void;
  className?: string;
}

export function CartItemRow({
  mode = 'cart',
  name,
  href,
  variantLabel,
  unitPrice,
  originalUnitPrice,
  quantity,
  checked = true,
  imageUrl,
  onCheckChange,
  onQuantityChange,
  onRemove,
  className,
}: CartItemRowProps) {
  const lineTotal = unitPrice * quantity;
  const isCart = mode === 'cart';

  const thumb = (
    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)] p-2">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-sm font-extrabold text-[var(--color-brand-green)]">
          3E
        </span>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-4 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 sm:flex-nowrap',
        className,
      )}
    >
      {isCart && (
        <FuwaCheckbox
          checked={checked}
          onChange={(next) => onCheckChange?.(next)}
          tone="green"
        />
      )}

      {/* Thumbnail */}
      {href ? (
        <a href={href} className="shrink-0 transition hover:opacity-85">
          {thumb}
        </a>
      ) : (
        thumb
      )}

      {/* Info */}
      <div className="min-w-0 flex-1 space-y-1">
        <h4 className="truncate text-sm font-bold text-[var(--color-brand-brown)] uppercase sm:text-base">
          {href ? (
            <a
              href={href}
              className="transition hover:text-[var(--color-brand-green)] hover:underline"
            >
              {name}
            </a>
          ) : (
            name
          )}
        </h4>
        {variantLabel && (
          <p className="text-xs font-medium text-[var(--color-text-secondary)]">
            Phân loại: {variantLabel}
          </p>
        )}
        <PriceDisplay
          price={unitPrice}
          originalPrice={originalUnitPrice}
          accent="sale"
          size="sm"
        />
      </div>

      {/* Stepper */}
      {onQuantityChange ? (
        <QuantityStepper
          value={quantity}
          tone={isCart ? 'outline' : 'yellow'}
          onChange={onQuantityChange}
        />
      ) : (
        <span className="text-sm font-bold text-[var(--color-text-strong)]">
          ×{quantity}
        </span>
      )}

      {/* Subtotal + Remove (Cart mode) */}
      {isCart && (
        <div className="flex items-center gap-3 sm:ml-2">
          <span className="min-w-[96px] text-right text-base font-extrabold text-[var(--color-sale)] tabular-nums sm:text-lg">
            {formatVnd(lineTotal)}
          </span>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Xóa ${name} khỏi giỏ hàng`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] transition hover:bg-[var(--color-sale)]/10 hover:text-[var(--color-sale)]"
            >
              ×
            </button>
          )}
        </div>
      )}
    </div>
  );
}
