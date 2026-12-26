import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { InlineText } from '@/features/blog/inline-text';
import { cmsMetadata, publishedEntries } from '@/lib/cms';

type Props = { params: Promise<{ path: string[] }> };

async function customPage({ params }: Props) {
  const { path } = await params;
  const href = '/' + path.join('/');
  const page = (await publishedEntries('page')).find(
    (item) => item.path.replace(/\/$/, '') === href,
  );
  if (!page) notFound();
  return page;
}

export async function generateMetadata(props: Props) {
  const page = await customPage(props);
  return cmsMetadata(page.path, {
    title: page.title,
    description: page.description || undefined,
    openGraph: {
      title: page.og_title || page.title,
      description: page.og_description || page.description || undefined,
    },
  });
}

export default async function CustomPage(props: Props) {
  const page = await customPage(props);
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-12 leading-relaxed wrap-anywhere sm:px-8 sm:py-16">
      <Link
        href="/"
        className="text-sm font-semibold text-[var(--color-brand-green)] hover:underline"
      >
        ← Trang chủ
      </Link>
      <h1 className="mt-5 text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
        {page.title}
      </h1>
      {page.image && (
        <Image
          unoptimized
          src={page.image}
          width={1200}
          height={600}
          alt={page.alt || page.title}
          className="h-auto w-full rounded-[var(--radius-lg)]"
        />
      )}
      {(page.body || page.description).split(/\r?\n/).map((line, index) =>
        line.startsWith('## ') ? (
          <h2
            key={index}
            className="pt-4 text-xl font-bold text-[var(--color-brand-brown)]"
          >
            {line.slice(3)}
          </h2>
        ) : (
          line.trim() && (
            <p className="whitespace-pre-wrap" key={index}>
              <InlineText text={line} />
            </p>
          )
        ),
      )}
    </article>
  );
}
