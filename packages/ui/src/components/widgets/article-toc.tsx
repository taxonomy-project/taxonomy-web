import { cn } from '../../utils';

export interface TocHeading {
  id: string;
  label: string;
  level: 1 | 2;
}

export interface ArticleTableOfContentsProps {
  title?: string;
  headings: TocHeading[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export function ArticleTableOfContents({
  title = 'Mục lục',
  headings,
  activeId,
  onSelect,
  className,
}: ArticleTableOfContentsProps) {
  return (
    <aside
      aria-label={title}
      className={cn(
        'w-full max-w-[340px] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5',
        className,
      )}
    >
      <h3 className="border-b border-[var(--color-brand-green)]/50 pb-3 text-lg font-bold text-[var(--color-brand-brown)]">
        {title}
      </h3>
      <ul className="mt-3.5 space-y-2.5">
        {headings.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id} className={item.level === 2 ? 'pl-4' : undefined}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  if (onSelect) {
                    e.preventDefault();
                    onSelect(item.id);
                  }
                }}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'block rounded px-2 py-1 text-sm leading-snug transition hover:bg-[var(--color-brand-green-tint)]',
                  item.level === 1
                    ? 'font-semibold text-[var(--color-brand-green)]'
                    : 'italic text-[var(--color-brand-green)]/90',
                  isActive && 'bg-[var(--color-brand-green-tint)] underline',
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
