'use client';

import { useEffect, useState } from 'react';
import { cn } from '../../utils';

export interface AnnouncementBarProps {
  messages: string[];
  autoPlayMs?: number;
  className?: string;
}

export function AnnouncementBar({
  messages,
  autoPlayMs = 5000,
  className,
}: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = messages.length;

  useEffect(() => {
    if (count <= 1 || !autoPlayMs || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [count, autoPlayMs, paused]);

  if (count === 0) return null;

  const safeIndex = index % count;
  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  return (
    <div
      role="region"
      aria-label="Thông báo ưu đãi"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={cn(
        'w-full bg-[var(--color-brand-yellow)] text-white',
        className,
      )}
      style={{
        minHeight: 'var(--header-announcement-h)',
        fontFamily: 'var(--font-nav)',
      }}
    >
      <div className="mx-auto flex min-h-[40px] max-w-[var(--container-max)] items-center justify-between gap-3 px-4 sm:px-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Thông báo trước"
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/95 transition-colors hover:bg-black/10 active:scale-95 disabled:opacity-40"
          disabled={count <= 1}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="relative h-6 flex-1 overflow-hidden">
          {messages.map((message, i) => {
            const isCurrent = i === safeIndex;
            return (
              <p
                key={message}
                aria-hidden={!isCurrent}
                className={cn(
                  'absolute inset-0 flex items-center justify-center truncate text-center text-sm font-extrabold tracking-wide text-white transition-all duration-300 ease-[var(--ease-standard)] sm:text-base',
                  isCurrent
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-2 opacity-0',
                )}
              >
                {message}
              </p>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Thông báo tiếp theo"
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/95 transition-colors hover:bg-black/10 active:scale-95 disabled:opacity-40"
          disabled={count <= 1}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
