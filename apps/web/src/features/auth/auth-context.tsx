'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { UserSession } from '@/data/types';
import { buildLoginRedirectUrl, ROUTES } from '@/lib/routes';
import {
  getSessionAction,
  loginAction,
  logoutAction,
  registerAction,
  type AuthActionResult,
} from './actions';
import type { LoginInput, RegisterInput } from './schemas';

export interface AuthContextValue {
  user: UserSession | null;
  isAuthenticated: boolean;
  isPending: boolean;
  login: (input: LoginInput) => Promise<AuthActionResult>;
  register: (
    input: RegisterInput,
    target?: string,
  ) => Promise<AuthActionResult>;
  logout: () => Promise<AuthActionResult>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export interface AuthProviderProps {
  initialUser: UserSession | null;
  children: ReactNode;
}

export function AuthProvider({ initialUser, children }: AuthProviderProps) {
  const [user, setUser] = useState<UserSession | null>(initialUser);
  const [syncedInitialUser, setSyncedInitialUser] =
    useState<UserSession | null>(initialUser);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  if (syncedInitialUser !== initialUser) {
    setSyncedInitialUser(initialUser);
    setUser(initialUser);
  }

  const login = useCallback(
    async (input: LoginInput): Promise<AuthActionResult> => {
      const result = await loginAction(input);
      if (result.ok && result.user) {
        setUser(result.user);
        startTransition(() => {
          router.refresh();
        });
      }
      return result;
    },
    [router],
  );

  const register = useCallback(
    async (
      input: RegisterInput,
      target?: string,
    ): Promise<AuthActionResult> => {
      const result = await registerAction(input, target);
      if (result.ok && result.user) {
        setUser(result.user);
        startTransition(() => {
          router.refresh();
        });
      }
      return result;
    },
    [router],
  );

  const logout = useCallback(async (): Promise<AuthActionResult> => {
    const result = await logoutAction();
    if (result.ok) {
      setUser(null);
      startTransition(() => {
        router.refresh();
      });
    }
    return result;
  }, [router]);

  const refreshSession = useCallback(async () => {
    const session = await getSessionAction();
    setUser(session);
  }, []);

  useEffect(() => {
    const refresh = () => router.refresh();
    const channel =
      typeof BroadcastChannel === 'function'
        ? new BroadcastChannel('fuwa-session')
        : null;
    channel?.addEventListener('message', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      channel?.close();
    };
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isPending,
      login,
      register,
      logout,
      refreshSession,
    }),
    [user, isPending, login, register, logout, refreshSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider.');
  }
  return ctx;
}

export interface AuthGuardProps {
  redirectTo?: string;
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Client-side guard for protected flows such as /dat-hang.
 * Redirects unauthenticated visitors to /tai-khoan?redirect=...
 */
export function AuthGuard({ redirectTo, children, fallback }: AuthGuardProps) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const targetPath = redirectTo ?? pathname ?? ROUTES.CHECKOUT;

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace(buildLoginRedirectUrl(targetPath));
    }
  }, [isAuthenticated, router, targetPath]);

  if (!isAuthenticated) {
    return (
      fallback ?? (
        <div className="mx-auto flex min-h-[40vh] max-w-[var(--container-max)] items-center justify-center px-4 py-16 text-center">
          <p className="text-base font-semibold text-[var(--color-text-body)]">
            Đang chuyển tới trang đăng nhập để tiếp tục đặt hàng...
          </p>
        </div>
      )
    );
  }

  return <>{children}</>;
}
