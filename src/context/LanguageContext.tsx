'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import * as translations from '@/locales';
import { LANGUAGE_COOKIE, localePath, stripLanguage, type Language } from '@/lib/i18n';

export { LANGUAGES, type Language } from '@/lib/i18n';

type TranslationsType = typeof translations.tr;

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: TranslationsType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The language comes from the URL (/en, /nl, …), so the server renders every page in its own language
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();

    // Opens the same page in another language and remembers the choice for bare URLs like thesoapopera.co
    const setLanguage = (lang: Language) => {
        document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
        if (lang === language) return;
        router.push(`${localePath(lang, stripLanguage(pathname))}${window.location.hash}`, { scroll: false });
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
