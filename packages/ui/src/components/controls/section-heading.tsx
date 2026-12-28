import { cn } from '../../utils';

export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  variant?: 'centered' | 'accent-bar';
  tone?: 'brown' | 'white' | 'green';
  className?: string;
}

const TITLE_TONE: Record<NonNullable<SectionHeadingProps['tone']>, string> = {
  brown: 'text-[var(--color-brand-brown)]',
  white: 'text-white',
  green: 'text-[var(--color-brand-green)]',
};

export function SectionHeading({
  title,
  subtitle,
  as = 'h2',
  variant = 'centered',
  tone = 'brown',
  className,
}: SectionHeadingProps) {
  const Heading = as;
  if (variant === 'accent-bar') {
    return (
      <div className={cn('flex items-stretch gap-3.5', className)}>
        <span
          aria-hidden="true"
          className="w-1.5 shrink-0 rounded-full bg-[var(--color-brand-brown)]"
        />
        <div>
          <Heading
            className={cn(
              'text-2xl font-bold tracking-tight uppercase sm:text-3xl lg:text-4xl',
              TITLE_TONE[tone],
            )}
          >
            {title}
          </Heading>
          {subtitle && (
            <p className="mt-1.5 text-sm text-[var(--color-text-body)] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('mx-auto max-w-3xl text-center', className)}>
      <Heading
        className={cn(
          'text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl',
          TITLE_TONE[tone],
        )}
      >
        {title}
      </Heading>
      {subtitle && (
        <p
          className={cn(
            'mt-3 text-base leading-relaxed sm:text-lg',
            tone === 'white'
              ? 'text-white/90'
              : 'text-[var(--color-text-body)]',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
