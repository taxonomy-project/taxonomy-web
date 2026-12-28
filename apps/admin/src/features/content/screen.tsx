import { loadContent } from './repository';
import type { Kind } from './model';
import { SeoStudio } from './seo-studio';
import { Workspace } from './workspace';

export async function ContentScreen({ kind }: { kind: Kind }) {
  const data = await loadContent(
    kind === 'page' ? ['page', 'menu'] : [kind],
    true,
  );
  if (!data)
    return (
      <p role="status" className="admin-panel">
        Cần quyền quản lý nội dung và cấu hình CMS trên Supabase để sử dụng tính
        năng này.
      </p>
    );
  if (kind === 'seo')
    return <SeoStudio entries={data.entries} assets={data.assets} />;
  return <Workspace kind={kind} entries={data.entries} assets={data.assets} />;
}
