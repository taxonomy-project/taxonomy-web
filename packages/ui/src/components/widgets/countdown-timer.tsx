'use client';

import { useEffect, useState } from 'react';
import { cn } from '../../utils';

export interface CountdownTimerProps {
  initialSeconds?: number;
  live?: boolean;
  className?: string;
}

function splitTime(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [
    { value: String(days).padStart(2, '0'), label: 'Ngày' },
    { value: String(hours).padStart(2, '0'), label: 'Giờ' },
    { value: String(minutes).padStart(2, '0'), label: 'Phút' },
    { value: String(seconds).padStart(2, '0'), label: 'Giây' },
  ];
}

export function CountdownTimer({
  initialSeconds = 3 * 86400 + 9 * 3600 + 42 * 60 + 18,
  live = true,
  className,
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [live]);

  const boxes = splitTime(remaining);

  return (
    <div
      role="timer"
      aria-label="Đồng hồ đếm ngược khuyến mãi"
      className={cn(
        'inline-flex flex-wrap items-center justify-center gap-3',
        className,
      )}
    >
      {boxes.map((box) => (
        <div
          key={box.label}
          className="flex min-w-[74px] flex-col items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-green)] px-3.5 py-2.5 text-white shadow-sm sm:min-w-[88px] sm:py-3"
        >
          <span className="text-2xl font-extrabold leading-none tabular-nums sm:text-3xl">
            {box.value}
          </span>
          <span className="mt-1 text-xs font-medium text-white/90 sm:text-sm">
            {box.label}
          </span>
        </div>
      ))}
    </div>
  );
}
