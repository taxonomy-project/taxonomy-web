import Link from 'next/link';
import type { ReactNode } from 'react';

const INLINE_TOKEN_RE =
  /(\[[^\[\]\n]{1,180}\]\(\/[a-z0-9_/-]{0,199}\)|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;

export function InlineText({ text }: { text: string }): ReactNode {
  return text.split(INLINE_TOKEN_RE).map((chunk, index) => {
    if (!chunk) return null;
    const link = /^\[([^\]]+)\]\((\/(?!\/)[a-z0-9_/-]*)\)$/.exec(chunk);
    if (link) {
      return (
        <Link
          key={index}
          href={link[2]}
          className="font-semibold text-[var(--color-brand-green)] underline underline-offset-2"
        >
          {link[1]}
        </Link>
      );
    }
    if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length > 4) {
      return (
        <strong
          key={index}
          className="font-bold text-[var(--color-brand-brown)]"
        >
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    if (chunk.startsWith('*') && chunk.endsWith('*') && chunk.length > 2) {
      return (
        <em key={index} className="italic">
          {chunk.slice(1, -1)}
        </em>
      );
    }
    return chunk;
  });
}
