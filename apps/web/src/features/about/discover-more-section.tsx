import Link from 'next/link';
import { TrackedLink } from '@/features/analytics/tracking';
import { ROUTES } from '@/lib/routes';

export interface DiscoverTile {
  title: string;
  href: string;
  imageUrl: string;
}

interface DiscoverMoreAboutSectionProps {
  featured?: {
    title: string;
    ctaLabel: string;
    href: string;
    imageUrl: string;
  };
  tiles?: DiscoverTile[];
}

const DEFAULT_FEATURED = {
  title: 'Chúng tôi là ai?',
  ctaLabel: 'TÌM HIỂU THÊM →',
  href: ROUTES.ABOUT_STORY,
  imageUrl: '/images/about/story-banner.webp',
};

const DEFAULT_TILES: DiscoverTile[] = [
  {
    title: 'Quy trình lên men',
    href: ROUTES.ECO_ENZYME_PROCESS,
    imageUrl: '/images/home/rebirth-story.webp',
  },
  {
    title: 'Sứ mệnh của chúng tôi',
    href: ROUTES.ABOUT_MISSION,
    imageUrl: '/images/home/eco-enzyme.webp',
  },
  {
    title: 'Chứng nhận và Giải thưởng',
    href: ROUTES.ABOUT_CERTIFICATIONS,
    imageUrl: '/images/about/cert-award-banner.webp',
  },
  {
    title: 'Cam kết phát triển bền vững',
    href: ROUTES.ABOUT_RESPONSIBILITY,
    imageUrl: '/images/about/story-journey-1.webp',
  },
];

export function DiscoverMoreAboutSection({
  featured = DEFAULT_FEATURED,
  tiles = DEFAULT_TILES,
}: DiscoverMoreAboutSectionProps) {
  return (
    <section className="bg-[var(--color-brand-yellow-soft)]/55 py-14 lg:py-18">
      <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
        <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)] sm:text-3xl">
          Tìm hiểu thêm về chúng tôi?
        </h2>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          {/* Left Featured Card */}
          <TrackedLink
            ctaId="learn-more"
            href={featured.href}
            className="group flex flex-col justify-between gap-4"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[var(--color-brand-brown)] group-hover:text-[var(--color-brand-green)]">
                {featured.title}
              </h3>
              <span className="inline-block text-xs font-extrabold tracking-wide text-[var(--color-brand-brown)] underline underline-offset-4 group-hover:text-[var(--color-brand-green)]">
                {featured.ctaLabel}
              </span>
            </div>
          </TrackedLink>

          {/* Right 2x2 Photo Grid */}
          <div className="grid grid-cols-2 gap-5">
            {tiles.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group flex flex-col gap-2"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.imageUrl}
                    alt={tile.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-sm font-bold text-[var(--color-brand-brown)] group-hover:text-[var(--color-brand-green)]">
                  {tile.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
