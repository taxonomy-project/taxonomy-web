'use client';

import { useState } from 'react';
import { cn } from '../../utils';

export interface FermentationStage {
  day: string;
  label: string;
  title: string;
  description: string;
}

export const DEFAULT_FERMENTATION_STAGES: FermentationStage[] = [
  {
    day: '01',
    label: 'CHUẨN BỊ',
    title: 'Thu gom & sơ chế vỏ dứa tươi từ nông trại Thanh Hóa',
    description:
      'Vỏ dứa tươi được chọn lọc, làm sạch và phối trộn cùng nước tinh khiết, đường mật theo tỷ lệ tiêu chuẩn tại nhà máy FUWA Biotech.',
  },
  {
    day: '30',
    label: 'CHUYỂN HÓA',
    title: 'Vi sinh vật bản địa kích hoạt quá trình lên men tự nhiên',
    description:
      'Hệ enzyme sinh học bắt đầu hình thành (Amylase, Protease, Lipase, Pectinase) phân giải chất hữu cơ và tạo hương thơm tự nhiên.',
  },
  {
    day: '60',
    label: 'CHÍN MUỒI',
    title: 'Ổn định pH và tối ưu hoạt lực làm sạch sinh học',
    description:
      'Dịch chiết Eco-Enzyme đạt độ chín ổn định, được kiểm nghiệm vi sinh và độ dịu nhẹ với da tay cùng nguồn nước thải.',
  },
  {
    day: '90',
    label: 'ĐẾN TAY BẠN',
    title: 'Lọc tinh, phối tinh dầu thiên nhiên & đóng chai chuẩn ISO',
    description:
      'Hoàn thiện công thức cùng tinh dầu cam/bạc hà tự nhiên, kiểm định chất lượng HACCP & ISO 9001:2015 trước khi giao đến mọi gia đình.',
  },
];

export interface FermentationTimelineProps {
  stages?: FermentationStage[];
  initialIndex?: number;
  className?: string;
}

export function FermentationTimeline({
  stages = DEFAULT_FERMENTATION_STAGES,
  initialIndex = 0,
  className,
}: FermentationTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const current = stages[activeIndex] ?? stages[0];
  const progressPct =
    stages.length > 1 ? (activeIndex / (stages.length - 1)) * 100 : 100;

  return (
    <section
      aria-label="Quy trình lên men Eco-Enzyme"
      className={cn(
        'w-full rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] p-6 sm:p-10',
        className,
      )}
    >
      {/* Big Day Counter */}
      <div className="text-center">
        <p className="text-6xl font-extrabold leading-none text-[var(--color-brand-yellow)] tabular-nums sm:text-7xl">
          {current.day}
        </p>
        <p className="mt-1 text-base font-semibold text-[var(--color-brand-yellow)]">
          Ngày
        </p>
      </div>

      {/* Interactive Stepper Bar */}
      <div className="relative mx-auto mt-8 max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute top-4 right-8 left-8 hidden h-1 rounded-full bg-[var(--color-border-default)] sm:block"
        >
          <div
            className="h-full rounded-full bg-[var(--color-brand-green)] transition-all duration-400"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const isReached = idx <= activeIndex;
            return (
              <button
                key={stage.day}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                className="group flex cursor-pointer flex-col items-center gap-2 rounded-[var(--radius-md)] p-2 text-center transition hover:bg-[var(--color-brand-green-tint)]"
              >
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold transition',
                    isActive
                      ? 'border-[var(--color-brand-green)] bg-[var(--color-brand-green)] text-white scale-110'
                      : isReached
                        ? 'border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]'
                        : 'border-[var(--color-border-default)] bg-white text-[var(--color-text-body)]',
                  )}
                >
                  {stage.day}
                </span>
                <span
                  className={cn(
                    'text-xs font-extrabold tracking-wide uppercase sm:text-sm',
                    isActive
                      ? 'text-[var(--color-brand-green)]'
                      : 'text-[var(--color-text-body)] group-hover:text-[var(--color-brand-green)]',
                  )}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Details */}
      <div className="mx-auto mt-8 grid max-w-4xl gap-6 rounded-[var(--radius-lg)] bg-[var(--color-brand-yellow-soft)]/70 p-6 sm:grid-cols-[180px_1fr] sm:items-center">
        <div className="flex aspect-square items-center justify-center rounded-[var(--radius-lg)] bg-white text-center shadow-sm">
          <div>
            <p className="text-3xl font-extrabold text-[var(--color-brand-green)]">
              {current.day} ngày
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--color-brand-brown)] uppercase">
              {current.label}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[var(--color-brand-brown)] sm:text-xl">
            {current.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
            {current.description}
          </p>
        </div>
      </div>
    </section>
  );
}
