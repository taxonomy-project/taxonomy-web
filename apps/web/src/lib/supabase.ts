import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { parseSupabaseSettings, resolveScope } from '@taxonomy/shared';
import type { Database } from '@taxonomy/shared/database';

const settings = () =>
  parseSupabaseSettings(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
const options = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
  global: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) =>
      fetch(input, { ...init, cache: 'no-store' }),
  },
};

export function catalogClient() {
  const config = settings();
  if (!config)
    throw new Error('Thiếu URL HTTPS hoặc publishable key Supabase của Web.');
  return createClient<Database>(config.url, config.key, options);
}

export function ingestionClient() {
  const config = settings();
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!config || !secret?.startsWith('sb_secret_')) {
    throw new Error(
      'Thiếu cấu hình Supabase hoặc SUPABASE_SECRET_KEY của Web.',
    );
  }
  return createClient<Database>(config.url, secret, options);
}

export function webScope() {
  return resolveScope(process.env.VERCEL_ENV, process.env.APP_DATA_SCOPE);
}

export function analyticsEnabled() {
  return process.env.ANALYTICS_ENABLED === 'true';
}
