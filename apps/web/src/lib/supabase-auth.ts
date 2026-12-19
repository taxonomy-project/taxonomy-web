import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { parseSupabaseSettings } from '@taxonomy/shared';
import type { Database } from '@taxonomy/shared/database';
import type { UserSession } from '@/data/types';

export const webAuthCookies = {
  name: 'taxonomy-web-session',
  httpOnly: true,
  sameSite: 'lax' as const,
};

export function webSupabaseSettings() {
  return parseSupabaseSettings(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

export async function webAuthClient() {
  const settings = webSupabaseSettings();
  if (!settings) return null;
  const jar = await cookies();
  return createServerClient<Database>(settings.url, settings.key, {
    cookieOptions: { ...webAuthCookies, secure: process.env.VERCEL === '1' },
    cookies: {
      getAll: () => jar.getAll(),
      setAll(changes) {
        try {
          changes.forEach(({ name, value, options }) =>
            jar.set(name, value, options),
          );
        } catch {
          // Server Components rely on src/proxy.ts to persist refreshed cookies.
        }
      },
    },
  });
}

export function mapSupabaseUserToSession(user: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
}): UserSession | null {
  if (!user.email) return null;
  const meta = user.user_metadata ?? {};
  const fullName =
    typeof meta.full_name === 'string' && meta.full_name.trim()
      ? meta.full_name.trim()
      : null;
  const phone =
    typeof meta.phone === 'string' && meta.phone.trim()
      ? meta.phone.trim()
      : null;

  return {
    id: user.id,
    email: user.email,
    fullName,
    phone,
  };
}

export async function getCurrentWebUser(): Promise<UserSession | null> {
  try {
    const client = await webAuthClient();
    if (!client) return null;
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return null;
    return mapSupabaseUserToSession(data.user);
  } catch {
    return null;
  }
}
