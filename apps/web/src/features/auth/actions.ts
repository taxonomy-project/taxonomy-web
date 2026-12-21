'use server';

import { cookies, headers } from 'next/headers';
import {
  callbackPath,
  returnCookie,
  shoppingReturn,
} from '@/features/account/navigation';
import type { UserSession } from '@/data/types';
import {
  getCurrentWebUser,
  mapSupabaseUserToSession,
  webAuthClient,
} from '@/lib/supabase-auth';
import {
  loginInputSchema,
  registerInputSchema,
  type LoginInput,
  type RegisterInput,
} from './schemas';

export interface AuthActionResult {
  ok: boolean;
  user?: UserSession | null;
  requiresEmailConfirmation?: boolean;
  message?: string;
  error?: string;
}

function mapSupabaseAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email hoặc mật khẩu chưa chính xác.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Tài khoản chưa xác thực email. Vui lòng kiểm tra hộp thư để xác nhận.';
  }
  if (
    lower.includes('already registered') ||
    lower.includes('already exists')
  ) {
    return 'Email này đã được đăng ký tài khoản.';
  }
  if (
    lower.includes('signups not allowed') ||
    lower.includes('signup is disabled')
  ) {
    return 'Tính năng đăng ký tài khoản mới đang tạm khóa trên hệ thống.';
  }
  if (lower.includes('rate limit')) {
    return 'Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.';
  }
  return 'Không thể thực hiện yêu cầu lúc này. Vui lòng thử lại.';
}

export async function loginAction(
  input: LoginInput,
): Promise<AuthActionResult> {
  const parsed = loginInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? 'Thông tin đăng nhập chưa hợp lệ.',
    };
  }

  const client = await webAuthClient();
  if (!client) {
    return {
      ok: false,
      error: 'Hệ thống xác thực Supabase chưa được cấu hình.',
    };
  }

  const { data, error } = await client.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      error: mapSupabaseAuthError(error?.message ?? ''),
    };
  }

  return {
    ok: true,
    user: mapSupabaseUserToSession(data.user),
    message: 'Đăng nhập thành công.',
  };
}

export async function registerAction(
  input: RegisterInput,
  target?: string,
): Promise<AuthActionResult> {
  const parsed = registerInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? 'Thông tin đăng ký chưa hợp lệ.',
    };
  }

  const client = await webAuthClient();
  if (!client) {
    return {
      ok: false,
      error: 'Hệ thống xác thực Supabase chưa được cấu hình.',
    };
  }

  const requestHeaders = await headers();
  const origin = requestHeaders.get('origin');
  const callback =
    origin &&
    URL.canParse(origin) &&
    new URL(origin).host ===
      (requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host'))
      ? new URL(callbackPath, origin).href
      : undefined;
  const { data, error } = await client.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: callback,
      data: {
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
      },
    },
  });

  if (error) {
    return {
      ok: false,
      error: mapSupabaseAuthError(error.message),
    };
  }

  const hasActiveSession = Boolean(data.session && data.user);
  if (!hasActiveSession) {
    (await cookies()).set(returnCookie, shoppingReturn(target), {
      path: '/',
      maxAge: 3600,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.VERCEL === '1',
    });
    return {
      ok: true,
      user: null,
      requiresEmailConfirmation: true,
      message:
        'Đăng ký thành công. Vui lòng kiểm tra email để xác thực tài khoản trước khi đăng nhập.',
    };
  }

  return {
    ok: true,
    user: data.user ? mapSupabaseUserToSession(data.user) : null,
    requiresEmailConfirmation: false,
    message: 'Đăng ký tài khoản thành công.',
  };
}

export async function logoutAction(): Promise<AuthActionResult> {
  const client = await webAuthClient();
  if (!client) {
    return { ok: true, user: null };
  }

  const { error } = await client.auth.signOut();
  if (error) {
    return {
      ok: false,
      error: 'Không thể đăng xuất lúc này. Vui lòng thử lại.',
    };
  }

  return { ok: true, user: null, message: 'Đã đăng xuất.' };
}

export async function getSessionAction(): Promise<UserSession | null> {
  return getCurrentWebUser();
}
