'use client';

import type { ReactNode } from 'react';
import type { UserSession } from '@/data/types';
import { AuthProvider } from '@/features/auth/auth-context';
import { CartProvider } from '@/features/cart/cart-context';

export interface AppProvidersProps {
  initialUser: UserSession | null;
  children: ReactNode;
}

export function AppProviders({ initialUser, children }: AppProvidersProps) {
  return (
    <AuthProvider initialUser={initialUser}>
      <CartProvider>{children}</CartProvider>
    </AuthProvider>
  );
}
