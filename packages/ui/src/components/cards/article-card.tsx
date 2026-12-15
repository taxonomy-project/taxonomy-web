import { cn } from '../../utils';

export interface ArticleCardProps {
  title: string;
  category: string;
  date: string;
  excerpt?: string;
  imageUrl?: string;
  href?: string;
  surface?: 'subtle' | 'transparent';
  className?: string;
}

export function ArticleCard({
  title,
  category,
  date,
  excerpt,
  imageUrl,
  href = '#bai-viet',
  surface = 'subtle',
  className,
}: ArticleCardProps) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-[var(--radius-lg)] transition duration-300 hover:-translate-y-1',
        surface === 'subtle' ? 'bg-[var(--color-bg-subtle)]' : 'bg-transparent',
        className,
      )}
    >
      <a href={href} className="flex h-full flex-col">
        <div className="aspect-[5/4] w-full overflow-hidden rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-brand-green-tint)] to-[var(--color-brand-yellow-soft)]">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-[var(--color-brand-green)]">
                {category}
              </span>
              <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                Ảnh minh họa bài viết (5:4)
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
          <p className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            <span className="font-semibold text-[var(--color-brand-brown)]">
              {category}
            </span>
            <span aria-hidden="true" className="text-[var(--color-text-muted)]">
              |
            </span>
            <span className="font-bold text-[var(--color-brand-green)]">
              {date}
            </span>
          </p>

          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[var(--color-brand-brown)] transition-colors group-hover:text-[var(--color-brand-green)] sm:text-xl">
            {title}
          </h3>

          {excerpt && (
            <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-text-body)]">
              {excerpt}
            </p>
          )}
        </div>
      </a>
    </article>
  );
}
