import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Playfair_Display, Lato, Caveat } from 'next/font/google';
import '../globals.css';
import Providers from '@/components/Providers';
import * as translations from '@/locales';
import { LANGUAGES, SITE_URL, isLanguage } from '@/lib/i18n';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-lato',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-caveat',
  display: 'swap',
});

// One static copy of the site per language; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map(({ code }) => ({ lang: code }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const { meta } = translations[lang];
  return {
    // Resolves relative URLs (canonical, hreflang, share images) against the main domain
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: '%s · The Soap Opera' },
    description: meta.description,
    openGraph: {
      type: 'website',
      siteName: 'The Soap Opera',
      title: meta.title,
      description: meta.description,
      locale: LANGUAGES.find(({ code }) => code === lang)?.ogLocale,
      images: [{ url: '/assets/quiet-ritual-1.jpg', alt: 'Quiet Ritual' }],
    },
    icons: {
      icon: '/icon.svg',
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${playfair.variable} ${lato.variable} ${caveat.variable} font-body bg-bg-cream text-primary antialiased scroll-smooth`}>
        <Providers language={lang}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
