import type { Metadata } from 'next';
import * as translations from '@/locales';
import { isLanguage, languageAlternates } from '@/lib/i18n';
import KvkkContent from './KvkkContent';

export async function generateMetadata({ params }: PageProps<'/[lang]/kvkk'>): Promise<Metadata> {
    const { lang } = await params;
    if (!isLanguage(lang)) return {};
    return { title: translations[lang].kvkk.page_title, alternates: languageAlternates(lang, '/kvkk') };
}

export default function Page() {
    return <KvkkContent />;
}
