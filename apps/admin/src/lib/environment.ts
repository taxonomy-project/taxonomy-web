import 'server-only';
import { parseSupabaseSettings, resolveScope } from '@taxonomy/shared';

export function supabaseSettings() {
  return parseSupabaseSettings(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

export function adminScope() {
  return resolveScope(process.env.VERCEL_ENV, process.env.APP_DATA_SCOPE);
}
