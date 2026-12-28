import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-11 w-full min-w-0 rounded-lg border border-input bg-white px-4 py-2 text-base text-foreground placeholder:text-[var(--color-text-body)]/60 md:text-sm',
        className,
      )}
      {...props}
    />
  );
}
