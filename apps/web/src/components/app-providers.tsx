'use client';

import type { ReactNode } from 'react';
import type { UserSession } from '@/data/types';
import { AnalyticsProvider } from '@/features/analytics/tracking';
import { AuthProvider } from '@/features/auth/auth-context';
import { CartProvider } from '@/features/cart/cart-context';

export interface AppProvidersProps {
  initialUser: UserSession | null;
  analyticsEnabled?: boolean;
  children: ReactNode;
}

export function AppProviders({
  initialUser,
  analyticsEnabled = false,
  children,
}: AppProvidersProps) {
  return (
    <AnalyticsProvider enabled={analyticsEnabled}>
      <AuthProvider initialUser={initialUser}>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </AnalyticsProvider>
  );
}
