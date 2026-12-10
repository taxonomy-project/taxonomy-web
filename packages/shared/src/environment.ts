import { z } from 'zod';

export type DataScope = 'test' | 'live';

export function resolveScope(
  vercelEnvironment: string | undefined,
  scope: string | undefined,
): DataScope {
  if (
    vercelEnvironment !== undefined &&
    !['development', 'preview', 'production'].includes(vercelEnvironment)
  ) {
    throw new Error('VERCEL_ENV không hợp lệ.');
  }
  if (scope !== undefined && scope !== 'live' && scope !== 'test') {
    throw new Error('APP_DATA_SCOPE phải là test hoặc live.');
  }
  if (vercelEnvironment === 'production' && scope === undefined) {
    throw new Error('Hãy cấu hình APP_DATA_SCOPE cho Vercel Production.');
  }
  if (scope === 'live' && vercelEnvironment !== 'production') {
    throw new Error(
      'Chỉ Vercel Production được phép dùng APP_DATA_SCOPE=live.',
    );
  }
  return scope ?? 'test';
}

const supabaseSettings = z.object({
  url: z.url({ protocol: /^https$/ }),
  key: z.string().regex(/^sb_publishable_[A-Za-z0-9_-]+$/),
});

export function parseSupabaseSettings(
  url: string | undefined,
  key: string | undefined,
) {
  const settings = supabaseSettings.safeParse({ url, key });
  return settings.success ? settings.data : null;
}
