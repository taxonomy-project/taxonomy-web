import 'server-only';
import { cache } from 'react';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import type { PublishedEntry } from '@taxonomy/shared/database';
import { ingestionClient, webScope } from './supabase';

export type { PublishedEntry };
export const publishedEntries = cache(
  async (kind: PublishedEntry['kind']): Promise<PublishedEntry[]> => {
    await connection();
    const scope = webScope();
    if (!process.env.SUPABASE_SECRET_KEY) return [];
    const client = ingestionClient();
    const entries: PublishedEntry[] = [];
    for (;;) {
      const { data, error, count } = await client
        .rpc(
          'published_content',
          { requested_kind: kind, requested_scope: scope },
          { count: 'exact' },
        )
        .order('position')
        .order('updated_at', { ascending: false })
        .order('id')
        .range(entries.length, entries.length + 499);
      if (error || !data) {
        console.error('CMS read failed', kind, error?.code);
        return [];
      }
      entries.push(...data);
      if (!data.length || entries.length >= (count ?? entries.length)) break;
    }
    return entries
      .filter(
        (e) =>
          e.published &&
          e.kind === kind &&
          e.data_scope === scope &&
          /^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]*$/.test(e.path),
      )
      .map((e) => ({
        ...e,
        image: e.image ? '/cms-image/' + kind + '/' + e.image : '',
      }));
  },
);

export async function cmsMetadata(
  path: string,
  fallback: Metadata,
  alternatePaths: string[] = [],
): Promise<Metadata> {
  const normalize = (value: string) => value.replace(/\/$/, '') || '/';
  const candidates = Array.from(
    new Set([path, ...alternatePaths].filter(Boolean).map(normalize)),
  );
  const route = candidates[0] ?? '/';
  const find = (rows: PublishedEntry[]) => {
    for (const candidate of candidates) {
      const match = rows.find((e) => normalize(e.path) === candidate);
      if (match) return match;
    }
    return undefined;
  };
  const entry =
    find(await publishedEntries('seo')) ??
    find(
      await publishedEntries(
        route.startsWith('/bai-viet/') ? 'article' : 'page',
      ),
    );
  if (!entry) return fallback;
  const title = entry.title;
  const description = entry.description || fallback.description || undefined;
  const site =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? 'https://' + process.env.VERCEL_URL
      : 'http://localhost:3000');
  return {
    ...fallback,
    title,
    description,
    metadataBase: new URL(site),
    openGraph: {
      ...fallback.openGraph,
      title: entry.og_title || title,
      description: entry.og_description || description,
      url: route,
      ...(entry.image
        ? { images: [{ url: entry.image, alt: entry.alt || title }] }
        : {}),
    },
  };
}
