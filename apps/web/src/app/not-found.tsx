import Link from 'next/link';
import { TrackedLink } from '@/features/analytics/tracking';
import { ROUTES } from '@/lib/routes';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-[var(--container-max)] flex-col items-center justify-center px-4 py-20 text-center sm:px-8">
      <p className="text-sm font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
        404 • FUWA3E
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
        Không tìm thấy trang
      </h1>
      <p className="mt-3 max-w-md text-base text-[var(--color-text-body)]">
        Đường dẫn bạn truy cập có thể đã được di chuyển hoặc không còn tồn tại.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={ROUTES.HOME}
          className="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-yellow)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--color-brand-yellow-hover)]"
        >
          VỀ TRANG CHỦ
        </Link>
        <TrackedLink
          ctaId="explore"
          href={ROUTES.PRODUCTS}
          className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border-2 border-[var(--color-brand-green)] px-6 py-3 text-sm font-bold text-[var(--color-brand-green)] transition hover:bg-[var(--color-brand-green)] hover:text-white"
        >
          KHÁM PHÁ SẢN PHẨM
        </TrackedLink>
      </div>
    </section>
  );
}
