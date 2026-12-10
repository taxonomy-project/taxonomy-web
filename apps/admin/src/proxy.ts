import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from '@taxonomy/shared/database';
import { supabaseSettings } from '@/lib/environment';
import { adminCookies } from '@/lib/supabase';

export async function proxy(request: NextRequest) {
  const settings = supabaseSettings();
  let response = NextResponse.next({ request });
  if (settings) {
    const client = createServerClient<Database>(settings.url, settings.key, {
      cookieOptions: { ...adminCookies, secure: process.env.VERCEL === '1' },
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(changes, headers) {
          changes.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          changes.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          for (const [name, value] of Object.entries(headers ?? {}))
            response.headers.set(name, value);
        },
      },
    });
    await client.auth.getClaims();
  }
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
