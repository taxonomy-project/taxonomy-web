import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Montserrat } from 'next/font/google';
import { AppProviders } from '@/components/app-providers';
import { WebShell } from '@/components/web-shell';
import { getCurrentWebUser } from '@/lib/supabase-auth';
import './globals.css';
import { SessionActivity } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';

const montserrat = Montserrat({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-fuwa-sans',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-fuwa-nav',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FUWA3E — Chế phẩm tẩy rửa sinh học Eco-Enzyme',
    template: '%s | FUWA3E',
  },
  description:
    'Chế phẩm tẩy rửa sinh học Eco-Enzyme lên men 90 ngày từ vỏ dứa. Sạch sâu, an toàn cho da tay và thân thiện với hệ sinh thái.',
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const initialUser = await getCurrentWebUser();
  const trackingOn = analyticsEnabled();

  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${beVietnamPro.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <AppProviders initialUser={initialUser} analyticsEnabled={trackingOn}>
          {trackingOn && <SessionActivity />}
          <WebShell>{children}</WebShell>
        </AppProviders>
      </body>
    </html>
  );
}
