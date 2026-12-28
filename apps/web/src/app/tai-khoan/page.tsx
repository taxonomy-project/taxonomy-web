import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AccountPage } from '@/features/account/account-page';

export const metadata: Metadata = {
  title: 'Tài khoản',
  description: 'Đăng nhập hoặc đăng ký tài khoản khách hàng FUWA3E.',
};

export default function AccountRoute() {
  return (
    <Suspense
      fallback={
        <div
          className="mx-auto min-h-[40vh] max-w-5xl px-4 py-16"
          aria-label="Đang tải tài khoản"
        />
      }
    >
      <AccountPage />
    </Suspense>
  );
}
