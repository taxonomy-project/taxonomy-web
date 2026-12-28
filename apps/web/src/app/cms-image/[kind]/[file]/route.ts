import { z } from 'zod';
import { publishedEntries } from '@/lib/cms';
import { ingestionClient, webScope } from '@/lib/supabase';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; file: string }> },
) {
  const { kind, file } = await params;
  const type = z
    .enum(['page', 'article', 'banner', 'menu', 'seo'])
    .safeParse(kind);
  const missing = () =>
    new Response(null, {
      status: 404,
      headers: { 'Cache-Control': 'no-store' },
    });
  if (!type.success || !/^[-a-f0-9]{36}\.(jpg|png|webp)$/.test(file))
    return missing();
  const entries = await publishedEntries(type.data);
  const url = '/cms-image/' + kind + '/' + file;
  if (!entries.some((entry) => entry.image === url || entry.body.includes(url)))
    return missing();
  const { data, error } = await ingestionClient()
    .storage.from('cms-images')
    .download(webScope() + '/' + file);
  if (
    error ||
    !data ||
    !['image/jpeg', 'image/png', 'image/webp'].includes(data.type)
  )
    return missing();
  return new Response(data, {
    headers: {
      'Content-Type': data.type,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
