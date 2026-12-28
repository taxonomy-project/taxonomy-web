'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  ChartColumn,
  ClipboardList,
  Box,
  FileText,
  Menu,
  ImageIcon,
  Search,
  UserRound,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
const links = [
  ['/', 'Tổng quan', LayoutGrid],
  ['/analytics', 'Phân tích', ChartColumn],
  ['/orders', 'Đơn đăng ký', ClipboardList],
  ['/products', 'Sản phẩm', Box],
  ['/articles', 'Bài viết', FileText],
  ['/pages', 'Trang và menu', Menu],
  ['/media', 'Ảnh và banner', ImageIcon],
  ['/seo', 'SEO', Search],
  ['/accounts', 'Tài khoản', UserRound],
] as const;

export function AdminNavigation({
  paths,
  search = false,
}: {
  paths: string[];
  search?: boolean;
}) {
  const path = usePathname();
  const [query, setQuery] = useState('');
  const available = links.filter(([href]) => paths.includes(href));
  if (search) {
    const normalize = (s: string) =>
      s
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .replaceAll('đ', 'd');
    const results = available.filter(([, label]) =>
      normalize(label).includes(normalize(query.trim())),
    );
    return (
      <form
        className="relative w-full max-w-2xl"
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim() && results[0]) {
            window.location.assign(results[0][0]);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setQuery('');
            e.currentTarget.querySelector('input')?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setQuery('');
        }}
      >
        <input
          type="search"
          aria-label="Tìm mục quản trị"
          placeholder="Tìm mục quản trị"
          className="h-12 w-full rounded-[20px] bg-accent py-3 pr-12 pl-5 text-sm text-foreground placeholder:text-[var(--color-text-body)]/55 lg:text-base"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Search
          size={20}
          className="pointer-events-none absolute top-3.5 right-4 text-[var(--color-text-body)]/55"
          aria-hidden
        />
        {query.trim() && (
          <div className="absolute z-20 mt-1 max-h-[max(6rem,calc(100dvh-10rem))] w-full overflow-y-auto overscroll-contain rounded-xl border border-border bg-white p-2 shadow-lg">
            {results.length ? (
              results.map(([href, label]) => (
                <Link
                  className="block rounded-lg p-2 hover:bg-accent"
                  key={href}
                  href={href}
                  onClick={() => setQuery('')}
                >
                  {label}
                </Link>
              ))
            ) : (
              <p className="p-2 text-sm">Không tìm thấy mục phù hợp.</p>
            )}
          </div>
        )}
      </form>
    );
  }
  return (
    <nav aria-label="Quản trị" className="flex flex-col gap-1 lg:gap-1.5">
      {available.map(([href, label, Icon]) => (
        <Link
          key={href}
          href={href}
          aria-current={
            path === href || path.startsWith(href + '/') ? 'page' : undefined
          }
          className="flex items-center gap-3.5 px-4 py-3.5 text-base font-bold transition-colors hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-foreground lg:gap-4 lg:px-7 lg:py-4 lg:text-lg"
        >
          <Icon size={22} aria-hidden className="shrink-0" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileMenu({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (e: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(e.target as Node))
        menu.current.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);
  return (
    <details
      ref={menu}
      key={path}
      className="group md:hidden"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.currentTarget.open = false;
          e.currentTarget.querySelector('summary')?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary
        aria-label="Menu quản trị"
        className="flex cursor-pointer list-none items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
      >
        <Menu size={18} />
        Menu
      </summary>
      <div
        className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-xl"
        onClick={(e) => {
          if ((e.target as Element).closest('a'))
            e.currentTarget.closest('details')?.removeAttribute('open');
        }}
      >
        {children}
      </div>
    </details>
  );
}
