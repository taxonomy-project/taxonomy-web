import type { NavItem } from '@taxonomy/ui';

type LinkEntry = {
  id: string;
  title: string;
  path: string;
  parent: string;
  category: string;
  position: number;
  updated_at: string;
};

export function menuGroups(
  entries: LinkEntry[],
  category: 'Điều hướng' | 'Footer',
): NavItem[] {
  const links = entries
    .filter((entry) => entry.category === category)
    .sort(
      (a, b) =>
        a.position - b.position ||
        b.updated_at.localeCompare(a.updated_at) ||
        a.id.localeCompare(b.id),
    );
  const roots = links.filter((entry) => !entry.parent);
  const children = new Map<string, LinkEntry[]>();
  // Editors can enter either the parent page's title or its internal URL.
  for (const entry of links) {
    if (!entry.parent) continue;
    const parent = roots.find(
      (root) => root.path === entry.parent || root.title === entry.parent,
    );
    if (!parent) continue;
    const group = children.get(parent.id) ?? [];
    group.push(entry);
    children.set(parent.id, group);
  }
  const nested = new Set(Array.from(children.values()).flat());
  return links
    .filter((entry) => !nested.has(entry))
    .map((entry) => ({
      key: entry.id,
      label: entry.title,
      href: entry.path,
      children: children
        .get(entry.id)
        ?.map((child) => ({ label: child.title, href: child.path })),
    }));
}
