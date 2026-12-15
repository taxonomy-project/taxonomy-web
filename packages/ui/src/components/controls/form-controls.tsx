'use client';

import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils';

export interface PillInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function PillInput({
  label,
  error,
  id,
  className,
  ...props
}: PillInputProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block pl-4 text-sm font-semibold text-[var(--color-brand-brown)]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'h-14 w-full rounded-[var(--radius-pill)] border-2 border-[var(--color-border-strong)] bg-[var(--color-bg-page)] px-6 text-base text-[var(--color-text-strong)] placeholder:text-[var(--color-text-body)] transition focus:border-[var(--color-brand-green)] focus:ring-4 focus:ring-[var(--color-brand-green)]/15 focus:outline-none disabled:opacity-50',
          error && 'border-[var(--color-sale)]',
          className,
        )}
        {...props}
      />
      {error && (
        <p
          role="alert"
          className="pl-4 text-xs font-medium text-[var(--color-sale)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export interface PillTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function PillTextarea({
  label,
  error,
  id,
  className,
  ...props
}: PillTextareaProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block pl-4 text-sm font-semibold text-[var(--color-brand-brown)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          'min-h-[160px] w-full rounded-[28px] border-2 border-[var(--color-border-strong)] bg-[var(--color-bg-page)] px-6 py-4 text-base text-[var(--color-text-strong)] placeholder:text-[var(--color-text-body)] transition focus:border-[var(--color-brand-green)] focus:ring-4 focus:ring-[var(--color-brand-green)]/15 focus:outline-none disabled:opacity-50',
          error && 'border-[var(--color-sale)]',
          className,
        )}
        {...props}
      />
      {error && (
        <p
          role="alert"
          className="pl-4 text-xs font-medium text-[var(--color-sale)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export interface FuwaCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  tone?: 'brown' | 'green';
  disabled?: boolean;
  className?: string;
}

export function FuwaCheckbox({
  checked,
  onChange,
  label,
  tone = 'green',
  disabled = false,
  className,
}: FuwaCheckboxProps) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 select-none',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span
          className={cn(
            'flex h-5 w-5 items-center justify-center rounded-[var(--radius-xs)] border-2 transition',
            checked
              ? 'border-[var(--color-brand-green)] bg-[var(--color-brand-green)] text-white'
              : tone === 'brown'
                ? 'border-[var(--color-brand-brown)] bg-white'
                : 'border-[var(--color-brand-green)] bg-white',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-brand-green)] peer-focus-visible:ring-offset-2',
          )}
        >
          {checked && (
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </span>
      </span>
      {label && (
        <span className="text-sm font-medium text-[var(--color-text-body)]">
          {label}
        </span>
      )}
    </label>
  );
}

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
> {
  onSearch?: (value: string) => void;
}

export function SearchInput({
  value,
  onChange,
  onSearch,
  placeholder = 'Tìm kiếm bài viết, mẹo vặt...',
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn('relative w-full max-w-[480px]', className)}>
      <input
        type="search"
        value={value}
        onChange={onChange}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onSearch) {
            onSearch(String(value ?? ''));
          }
        }}
        placeholder={placeholder}
        className="h-12 w-full rounded-[var(--radius-pill)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] pr-12 pl-5 text-sm text-[var(--color-text-strong)] placeholder:text-[var(--color-text-muted)] transition focus:border-[var(--color-brand-green)] focus:ring-4 focus:ring-[var(--color-brand-green)]/15 focus:outline-none sm:text-base"
        {...props}
      />
      <button
        type="button"
        onClick={() => onSearch?.(String(value ?? ''))}
        aria-label="Tìm kiếm"
        className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-brand-green)] transition hover:bg-[var(--color-brand-green-tint)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </button>
    </div>
  );
}
