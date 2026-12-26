import Link from 'next/link';

export function InlineText({ text }: { text: string }) {
  return text
    .split(/(\[[^\[\]\n]{1,180}\]\(\/[a-z0-9_/-]{0,199}\))/g)
    .map((chunk, index) => {
      const link = /^\[([^\]]+)\]\((\/(?!\/)[a-z0-9_/-]*)\)$/.exec(chunk);
      return link ? (
        <Link
          key={index}
          href={link[2]}
          className="font-semibold text-[var(--color-brand-green)] underline"
        >
          {link[1]}
        </Link>
      ) : (
        chunk
      );
    });
}
