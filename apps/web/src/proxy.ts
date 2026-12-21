import { callbackPath } from '@/features/account/navigation';
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from '@taxonomy/shared/database';
import { webAuthCookies, webSupabaseSettings } from '@/lib/supabase-auth';

const PRIVATE_ROUTE_PREFIXES = ['/tai-khoan', '/dat-hang', '/gio-hang'];

export async function proxy(request: NextRequest) {
  // Supabase can fall back to the configured Site URL.
  const url = request.nextUrl;
  if (
    request.method === 'GET' &&
    url.pathname === '/' &&
    (url.searchParams.has('code') || url.searchParams.has('error_description'))
  ) {
    const callback = url.clone();
    callback.pathname = callbackPath;
    const response = NextResponse.redirect(callback, 303);
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Referrer-Policy', 'no-referrer');
    return response;
  }
  const settings = webSupabaseSettings();
  let response = NextResponse.next({ request });
  let cookiesMutated = false;

  const hasWebSessionCookie = request.cookies
    .getAll()
    .some((cookie) => cookie.name.startsWith(webAuthCookies.name));

  if (settings && hasWebSessionCookie) {
    const client = createServerClient<Database>(settings.url, settings.key, {
      cookieOptions: { ...webAuthCookies, secure: process.env.VERCEL === '1' },
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(changes, headers) {
          cookiesMutated = true;
          changes.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          changes.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          for (const [name, value] of Object.entries(headers ?? {})) {
            response.headers.set(name, value);
          }
        },
      },
    });
    await client.auth.getClaims();
  }

  const isPrivateRoute = PRIVATE_ROUTE_PREFIXES.some((prefix) =>
    request.nextUrl.pathname.startsWith(prefix),
  );

  if (isPrivateRoute || hasWebSessionCookie || cookiesMutated) {
    response.headers.set('Cache-Control', 'private, no-store');
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
