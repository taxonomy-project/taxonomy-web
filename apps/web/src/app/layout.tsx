import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Taxonomy', template: '%s | Taxonomy' },
  description: 'Khám phá sản phẩm và gửi đăng ký để được liên hệ.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="flex min-h-dvh flex-col font-sans">
        <a className="sr-only focus:not-sr-only focus:p-3" href="#main">
          Đến nội dung chính
        </a>
        <header className="border-b border-emerald-950/15">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
            <Link href="/" className="text-2xl font-semibold tracking-tight">
              Taxonomy
            </Link>
            <nav
              aria-label="Điều hướng chính"
              className="flex flex-wrap gap-5 text-sm font-medium"
            >
              <Link href="/">Trang chủ</Link>
              <Link href="/products">Sản phẩm</Link>
            </nav>
          </div>
        </header>
        <main
          id="main"
          className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-16"
        >
          {children}
        </main>
        <footer className="border-t border-emerald-950/15">
          <div className="mx-auto max-w-6xl px-5 py-5 text-sm sm:px-8">
            Taxonomy
          </div>
        </footer>
      </body>
    </html>
  );
}
