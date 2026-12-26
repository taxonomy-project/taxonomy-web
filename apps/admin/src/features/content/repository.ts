import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { permissions, type DataScope } from '@taxonomy/shared';
import type { Database } from '@taxonomy/shared/database';
import { getAuthorizedSession } from '@/features/auth/authorization';
import { adminScope } from '@/lib/environment';
import type { Asset, Entry, Content, Kind } from './model';

type Row = Entry & { data_scope: DataScope };
type CmsDatabase = Database & {
  public: {
    Functions: {
      reorder_cms_menu: {
        Args: {
          requested_scope: DataScope;
          requested_id: string;
          step: number;
        };
        Returns: boolean;
      };
    };
    Tables: {
      cms_entries: {
        Row: Row;
        Insert: Content & { data_scope: DataScope };
        Update: Partial<Content> & { updated_at: string };
        Relationships: [];
      };
    };
  };
};

export async function cmsAccess() {
  const { session } = await getAuthorizedSession(permissions.manageContent);
  if (!session) return null;
  const scope = adminScope();
  const client = session.client as unknown as SupabaseClient<CmsDatabase>;
  return {
    scope,
    client,
    entries: () => client.from('cms_entries'),
    bucket: client.storage.from('cms-images'),
  };
}

export async function loadContent(kinds: Kind[], withImages: boolean) {
  const access = await cmsAccess();
  if (!access) return null;
  const { scope, entries, bucket } = access;
  const { data, error } = await entries()
    .select('*')
    .eq('data_scope', scope)
    .in('kind', kinds)
    .order('position')
    .order('updated_at', { ascending: false })
    .order('id');
  if (error) throw new Error('Không thể tải nội dung.');
  const assets: Asset[] = [];
  if (withImages) {
    const { data: files, error: listError } = await bucket.list(scope, {
      limit: 1000,
      sortBy: { column: 'created_at', order: 'desc' },
    });
    if (listError) throw new Error('Không thể tải thư viện ảnh.');
    if (files.length) {
      const { data: links, error: linkError } = await bucket.createSignedUrls(
        files.map((file) => scope + '/' + file.name),
        3600,
      );
      if (linkError) throw new Error('Không thể tải ảnh.');
      for (const link of links) {
        if (link.signedUrl && link.path)
          assets.push({
            name: link.path.slice(scope.length + 1),
            url: link.signedUrl,
          });
      }
    }
  }
  return { entries: data, assets };
}
