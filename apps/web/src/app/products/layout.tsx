import type { ReactNode } from 'react';

export default function LegacyProductsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
      {children}
    </div>
  );
}
