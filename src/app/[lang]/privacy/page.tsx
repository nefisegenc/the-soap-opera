import type { Metadata } from 'next';
import * as translations from '@/locales';
import { isLanguage, languageAlternates } from '@/lib/i18n';
import PrivacyContent from './PrivacyContent';

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
    const { lang } = await params;
    if (!isLanguage(lang)) return {};
    return { title: translations[lang].privacy.page_title, alternates: languageAlternates(lang, '/privacy') };
}

export default function Page() {
    return <PrivacyContent />;
}
