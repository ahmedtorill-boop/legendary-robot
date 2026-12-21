import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'الصعيدي – سنترال الصعيدي لخدمات المحمول والكمبيوتر',
  description: 'موبايلات وإكسسوارات وكمبيوتر وصيانة – شبرابابل',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'الصعيدي', statusBarStyle: 'default' },
};
export const viewport: Viewport = { themeColor: '#C8102E', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
