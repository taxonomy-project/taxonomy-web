import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils';

export type FuwaButtonVariant =
  | 'primary'
  | 'outline-light'
  | 'outline-green'
  | 'solid-green'
  | 'soft-yellow'
  | 'subtle-dark'
  | 'gradient-lg';

export type FuwaButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface FuwaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: FuwaButtonVariant;
  size?: FuwaButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<FuwaButtonVariant, string> = {
  primary:
    'rounded-[var(--radius-pill)] bg-[var(--color-brand-yellow)] text-[var(--color-bg-page)] font-extrabold uppercase tracking-wide border-2 border-[var(--color-brand-yellow)] hover:bg-[var(--color-bg-page)] hover:text-[var(--color-brand-green)] hover:border-[var(--color-brand-green)]',
  'outline-light':
    'rounded-[var(--radius-pill)] bg-transparent border-2 border-[var(--color-brand-yellow)] text-[var(--color-bg-page)] font-extrabold hover:bg-[var(--color-brand-yellow)] hover:text-[var(--color-bg-page)]',
  'outline-green':
    'rounded-[var(--radius-pill)] bg-[var(--color-bg-page)] border-2 border-[var(--color-brand-green)] text-[var(--color-brand-green)] font-bold hover:bg-[var(--color-brand-green)] hover:text-[var(--color-bg-page)]',
  'solid-green':
    'rounded-[var(--radius-pill)] bg-[var(--color-brand-green)] text-[var(--color-bg-page)] font-bold hover:bg-[var(--color-brand-green-hover)]',
  'soft-yellow':
    'rounded-[var(--radius-sm)] bg-[var(--color-brand-yellow-soft)] text-[var(--color-text-strong)] font-semibold hover:bg-[var(--color-brand-yellow)]',
  'subtle-dark':
    'rounded-[var(--radius-sm)] bg-[var(--color-text-body)] text-white font-medium hover:bg-[var(--color-brand-green)]',
  'gradient-lg':
    'rounded-[var(--radius-pill)] text-white font-extrabold uppercase tracking-wider hover:shadow-md hover:-translate-y-0.5',
};

const SIZE_CLASSES: Record<FuwaButtonSize, string> = {
  sm: 'h-9 px-4 text-xs sm:text-sm',
  md: 'h-12 px-6 text-sm sm:text-base',
  lg: 'h-14 px-8 text-base sm:text-lg',
  xl: 'h-16 px-10 text-lg sm:text-xl',
};

export function fuwaButtonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: {
  variant?: FuwaButtonVariant;
  size?: FuwaButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className,
  );
}

export function FuwaButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  style,
  type = 'button',
  ...props
}: FuwaButtonProps) {
  return (
    <button
      type={type}
      className={fuwaButtonClasses({ variant, size, fullWidth, className })}
      style={
        variant === 'gradient-lg'
          ? { backgroundImage: 'var(--gradient-cta-promo)', ...style }
          : style
      }
      {...props}
    />
  );
}
