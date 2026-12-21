import { Suspense } from 'react';
import { AccountPage } from '@/features/account/account-page';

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
