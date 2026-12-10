import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@taxonomy/shared/database';
import { supabaseSettings } from './environment';

export const adminCookies = {
  name: 'taxonomy-admin-session',
  httpOnly: true,
  sameSite: 'lax' as const,
};

export async function adminClient() {
  const settings = supabaseSettings();
  if (!settings) return null;
  const jar = await cookies();
  return createServerClient<Database>(settings.url, settings.key, {
    cookieOptions: { ...adminCookies, secure: process.env.VERCEL === '1' },
    cookies: {
      getAll: () => jar.getAll(),
      setAll(changes) {
        try {
          changes.forEach(({ name, value, options }) =>
            jar.set(name, value, options),
          );
        } catch {
          // Server Components rely on the request proxy to refresh session cookies.
        }
      },
    },
  });
}
