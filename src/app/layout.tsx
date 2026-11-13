import type { Metadata } from 'next';
import { Bodoni_Moda, Inter } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ContactCta } from '@/components/layout/ContactCta';
import { ScrollToTop } from '@/components/layout/ScrollToTop';

const bodoniModa = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni-moda',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://borafilm.com'),
  title: {
    default: 'Bora Film | Düğün Fotoğrafçılığı ve Sinematik Filmler',
    template: '%s | Bora Film',
  },
  description:
    'Samsun merkezli, dünyanın dört bir yanında samimi, editoryal ve belgesel tarzda düğün fotoğrafçılığı ve sinematik video prodüksiyonu.',
  keywords: [
    'düğün fotoğrafçısı',
    'samsun düğün fotoğrafçısı',
    'sinematik düğün hikayesi',
    'düğün klibi',
    'editoryal düğün çekimi',
    'bora film',
  ],
  authors: [{ name: 'Bora Film' }],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://borafilm.com',
    siteName: 'Bora Film',
    title: 'Bora Film | Düğün Fotoğrafçılığı ve Sinematik Filmler',
    description:
      'Samsun merkezli, dünyanın dört bir yanında samimi, editoryal ve belgesel tarzda düğün fotoğrafçılığı ve sinematik filmler.',
    images: [
      {
        url: '/images/couple-hills.jpg',
        width: 1200,
        height: 800,
        alt: 'Bora Film — Bazı günler sonsuza dek yaşamayı hak eder.',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${bodoniModa.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-forest text-cream font-sans antialiased">
        <ScrollToTop />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <ContactCta />
        <SiteFooter />
      </body>
    </html>
  );
}
