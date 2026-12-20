'use client';

import { useEffect, useState } from 'react';
import { SubNavBar, type SubNavItem } from '@taxonomy/ui';

export interface AnchorSubNavProps {
  items: SubNavItem[];
  tone?: 'yellow-soft' | 'subtle' | 'transparent' | 'muted';
}

export function AnchorSubNav({
  items,
  tone = 'yellow-soft',
}: AnchorSubNavProps) {
  const [activeKey, setActiveKey] = useState(items[0]?.key ?? '');

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.key))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveKey(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleSelect = (key: string) => {
    setActiveKey(key);
    const target = document.getElementById(key);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-[76px] z-20 shadow-xs">
      <SubNavBar
        items={items}
        activeKey={activeKey}
        tone={tone}
        onSelect={handleSelect}
      />
    </div>
  );
}
