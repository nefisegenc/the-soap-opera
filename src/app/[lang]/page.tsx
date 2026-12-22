import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductSection from '@/components/ProductSection';
import About from '@/components/About';
import Sustainability from '@/components/Sustainability';
import Rituals from '@/components/Rituals';
import Footer from '@/components/Footer';
import BlogSection from '@/components/blog/BlogSection';
import { getPosts } from '@/lib/blog';
import { CURRENCY, QUIET_RITUAL } from '@/lib/products';
import { SITE_URL, isLanguage, languageAlternates, localePath, type Language } from '@/lib/i18n';
import * as translations from '@/locales';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  return isLanguage(lang) ? { alternates: languageAlternates(lang) } : {};
}

// Tells search engines who the brand is and what the shop sells, in the page's language
const structuredData = (lang: Language) => {
  const t = translations[lang];
  const organization = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: 'The Soap Opera',
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        email: 'info@thesoapopera.co',
        sameAs: ['https://instagram.com/thesoapopera.co', 'https://linkedin.com/company/thesoapopera/'],
      },
      {
        '@type': 'WebSite',
        name: 'The Soap Opera',
        alternateName: 'thesoapopera',
        url: SITE_URL,
        inLanguage: lang,
        publisher: { '@id': organization },
      },
      {
        '@type': 'Product',
        name: QUIET_RITUAL.name,
        description: t.products.product_description,
        category: t.products.product_subtitle,
        sku: QUIET_RITUAL.id,
        image: QUIET_RITUAL.images.map((src) => `${SITE_URL}${src}`),
        brand: { '@type': 'Brand', name: 'The Soap Opera' },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}${localePath(lang, '/#products')}`,
          price: (QUIET_RITUAL.unitAmount / 100).toFixed(2),
          priceCurrency: CURRENCY.toUpperCase(),
          availability: 'https://schema.org/InStock',
          seller: { '@id': organization },
        },
      },
    ],
  };
};

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;

  return (
    <main>
      {isLanguage(lang) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c') }}
        />
      )}
      <Navbar />
      <Hero />
      <ProductSection />
      <Sustainability />
      <Rituals />
      <About />
      {isLanguage(lang) && <BlogSection posts={getPosts(lang)} />}
      <Footer />
    </main>
  );
}
