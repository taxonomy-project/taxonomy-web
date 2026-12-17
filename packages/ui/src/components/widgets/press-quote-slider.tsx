'use client';

import { useState } from 'react';
import { cn } from '../../utils';

export interface PressQuote {
  source: string;
  quote: string;
}

export const DEFAULT_PRESS_QUOTES: PressQuote[] = [
  {
    source: 'VTV1',
    quote:
      'FUWA3E biến hàng trăm tấn vỏ dứa mỗi năm thành chế phẩm tẩy rửa sinh học an toàn, mở ra hướng kinh tế tuần hoàn bền vững tại Việt Nam.',
  },
  {
    source: 'VnExpress',
    quote:
      'Hành trình đãi “rác” tìm vàng ở những cánh đồng dứa Thanh Hóa đã đưa sản phẩm Việt đạt chứng nhận quốc tế The Vegan Society.',
  },
  {
    source: 'Tuổi Trẻ',
    quote:
      'Mô hình hơn 200 trạm Refill FUWA3E giúp người tiêu dùng giảm đáng kể rác thải nhựa dùng một lần trong sinh hoạt hàng ngày.',
  },
  {
    source: 'Thanh Niên',
    quote:
      'Chế phẩm lên men tự nhiên 90 ngày không chỉ làm sạch hiệu quả mà còn góp phần làm sạch đường ống và nguồn nước sinh hoạt.',
  },
  {
    source: 'Forbes Vietnam',
    quote:
      'Một doanh nghiệp xanh tiêu biểu giải bài toán phụ phẩm nông nghiệp bằng công nghệ sinh học gần gũi với mọi gia đình.',
  },
  {
    source: 'Cafebiz',
    quote:
      'Chiến binh trái cây FUWA3E chinh phục người dùng nhờ bảng thành phần minh bạch và trải nghiệm dịu nhẹ cho da nhạy cảm.',
  },
  {
    source: 'VietnamNet',
    quote:
      'Từ dự án khởi nghiệp xã hội đến giải thưởng Human Act Prize và ClimateLaunchpad, FUWA3E khẳng định vị thế hàng Việt chất lượng cao.',
  },
];

export interface PressQuoteSliderProps {
  quotes?: PressQuote[];
  className?: string;
}

export function PressQuoteSlider({
  quotes = DEFAULT_PRESS_QUOTES,
  className,
}: PressQuoteSliderProps) {
  const [index, setIndex] = useState(0);
  if (quotes.length === 0) return null;

  const current = quotes[index % quotes.length];

  return (
    <section
      aria-label="Báo chí nói về FUWA3E"
      className={cn(
        'w-full rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] px-6 py-12 text-center sm:px-12',
        className,
      )}
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
          Báo chí nói về FUWA3E
        </p>
        <blockquote className="min-h-[96px] text-lg font-bold leading-relaxed text-[var(--color-brand-yellow-hover)] sm:text-2xl">
          “{current.quote}”
        </blockquote>
        <p className="text-base font-extrabold text-[var(--color-brand-brown)]">
          - {current.source} -
        </p>

        <div className="flex items-center justify-center gap-2.5 pt-2">
          {quotes.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.source}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Xem trích dẫn từ ${item.source}`}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'h-3.5 w-3.5 cursor-pointer rounded-full transition-all',
                  active
                    ? 'scale-110 bg-[var(--color-brand-yellow)] ring-2 ring-[var(--color-brand-brown)]/25'
                    : 'bg-[var(--color-brand-brown)]/30 hover:bg-[var(--color-brand-brown)]/55',
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
