'use client';
import { useEffect, useState } from 'react';
import { FuwaButton } from '@taxonomy/ui';
import { ROUTES } from '@/lib/routes';
import { getSessionAction } from '@/features/auth/actions';
import { successPath, withReturn } from './navigation';

export function RegistrationStatus({
  target,
  success = false,
  email,
  onBack,
}: {
  target: string;
  success?: boolean;
  email?: string;
  onBack?: () => void;
}) {
  const [hint, setHint] = useState('');
  const label =
    target === ROUTES.CHECKOUT
      ? 'Tiếp tục đặt hàng'
      : target === ROUTES.HOME
        ? 'Về trang chủ'
        : 'Tiếp tục mua sắm';
  useEffect(() => {
    if (success) {
      const channel =
        typeof BroadcastChannel === 'function'
          ? new BroadcastChannel('fuwa-session')
          : null;
      channel?.postMessage('confirmed');
      channel?.close();
      const timer = window.setTimeout(
        () => window.location.replace(target),
        3500,
      );
      return () => window.clearTimeout(timer);
    }
    let stopped = false;
    const check = async () => {
      try {
        const user = await getSessionAction();
        if (
          !stopped &&
          user &&
          user.email.toLowerCase() === email?.toLowerCase()
        )
          window.location.replace(withReturn(successPath, target));
      } catch {
        if (!stopped)
          setHint('Chưa kết nối được. Vui lòng thử lại sau ít phút.');
      }
    };
    const channel =
      typeof BroadcastChannel === 'function'
        ? new BroadcastChannel('fuwa-session')
        : null;
    channel?.addEventListener('message', check);
    window.addEventListener('focus', check);
    void check();
    return () => {
      stopped = true;
      channel?.close();
      window.removeEventListener('focus', check);
    };
  }, [success, target, email]);
  return (
    <section className="grid min-h-[60vh] place-items-center bg-[var(--color-brand-green-tint)] px-4 py-12 sm:py-20">
      <div
        className="w-full max-w-xl rounded-[var(--radius-xl)] bg-[var(--color-bg-surface)] px-6 py-10 text-center shadow-[var(--shadow-card)] sm:px-12"
        role="status"
      >
        <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-green)]">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {success ? (
              <path d="m4 12 5 5L20 6" />
            ) : (
              <>
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 9 7 9-7" />
              </>
            )}
          </svg>
        </div>
        <h1 className="text-2xl font-extrabold text-[var(--color-brand-brown)] sm:text-3xl">
          {success ? 'Đăng ký thành công' : 'Kiểm tra email của bạn'}
        </h1>
        {success ? (
          <>
            <p className="my-6 leading-7">
              Bạn đã đăng nhập.{' '}
              {target === ROUTES.CHECKOUT
                ? 'Đang chuyển bạn đến trang đặt hàng…'
                : target === ROUTES.HOME
                  ? 'Đang chuyển bạn về trang chủ…'
                  : 'Đang đưa bạn trở lại trang mua sắm…'}
            </p>
            <FuwaButton
              variant="solid-green"
              onClick={() => window.location.replace(target)}
            >
              {label}
            </FuwaButton>
          </>
        ) : (
          <>
            <p className="mt-5 leading-7">
              Mở thư xác nhận gửi đến{' '}
              <strong className="break-all">{email}</strong> và bấm vào liên kết
              để hoàn tất đăng ký.
            </p>
            <p className="my-5 rounded-[var(--radius-md)] bg-[var(--color-brand-green-tint)] p-4 text-sm leading-6">
              Mở liên kết trong cùng trình duyệt để tự động đăng nhập. Nếu đã
              xác nhận ở trình duyệt khác, hãy đăng nhập tại đây để tiếp tục.
            </p>
            <FuwaButton variant="solid-green" onClick={onBack}>
              Quay lại đăng nhập
            </FuwaButton>
            <p className="mt-5 text-sm text-[var(--color-text-secondary)]">
              {hint || 'Chưa nhận được thư? Hãy kiểm tra mục thư rác.'}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
