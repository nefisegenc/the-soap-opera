import type { Metadata } from 'next';
import * as translations from '@/locales';
import { isLanguage, languageAlternates } from '@/lib/i18n';
import CookiesContent from './CookiesContent';

export async function generateMetadata({ params }: PageProps<'/[lang]/cookies'>): Promise<Metadata> {
    const { lang } = await params;
    if (!isLanguage(lang)) return {};
    return { title: translations[lang].cookies.page_title, alternates: languageAlternates(lang, '/cookies') };
}

export default function Page() {
    return <CookiesContent />;
}
