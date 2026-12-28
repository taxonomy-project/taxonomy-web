'use client';

import { useEffect, useState } from 'react';
import { ArticleTableOfContents, type TocHeading } from '@taxonomy/ui';

export function BlogDetailTocClient({
  headings,
  variant = 'desktop',
}: {
  headings: TocHeading[];
  variant?: 'desktop' | 'mobile';
}) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? '');

  useEffect(() => {
    const targets = headings
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0.1 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const handleSelect = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (headings.length === 0) return null;

  if (variant === 'mobile') {
    return (
      <details className="rounded-[var(--radius-md)] bg-[var(--color-brand-yellow-soft)] p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-bold text-[var(--color-brand-brown)]">
          Mục lục ({headings.length} mục)
        </summary>
        <div className="mt-3">
          <ArticleTableOfContents
            title="Mục lục"
            headings={headings}
            activeId={activeId}
            onSelect={handleSelect}
            className="max-w-none border-0 bg-transparent p-0"
          />
        </div>
      </details>
    );
  }

  return (
    <div className="sticky top-24 hidden lg:block">
      <ArticleTableOfContents
        title="Mục lục"
        headings={headings}
        activeId={activeId}
        onSelect={handleSelect}
        className="max-w-none border-0 bg-[var(--color-brand-yellow-soft)] shadow-xs"
      />
    </div>
  );
}
