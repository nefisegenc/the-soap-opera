// Site languages and URL helpers, shared by server code (routes, metadata, proxy) and the browser.
// Every page lives under a language prefix (/en, /nl, …) so search engines can index each language.
import type { MetadataRoute } from 'next';

export type Language = 'tr' | 'en' | 'nl' | 'de' | 'fr' | 'es' | 'it';

// Shown in the language menu, each in its own language
export const LANGUAGES: { code: Language; label: string; ogLocale: string }[] = [
    { code: 'tr', label: 'Türkçe', ogLocale: 'tr_TR' },
    { code: 'en', label: 'English', ogLocale: 'en_GB' },
    { code: 'nl', label: 'Nederlands', ogLocale: 'nl_NL' },
    { code: 'de', label: 'Deutsch', ogLocale: 'de_DE' },
    { code: 'fr', label: 'Français', ogLocale: 'fr_FR' },
    { code: 'es', label: 'Español', ogLocale: 'es_ES' },
    { code: 'it', label: 'Italiano', ogLocale: 'it_IT' },
];

// Used when nothing says which language a visitor reads (search engines, unknown browsers)
export const DEFAULT_LANGUAGE: Language = 'en';

// Remembers the visitor's own choice from the language menu, read by the proxy on bare URLs
export const LANGUAGE_COOKIE = 'language';

export const SITE_URL = 'https://www.thesoapopera.co';

export const isLanguage = (value: unknown): value is Language => LANGUAGES.some((lang) => lang.code === value);

// '/#products' → '/nl#products', '/privacy' → '/nl/privacy', '/' → '/nl'
export const localePath = (language: Language, path = '/') => {
    if (path === '/' || path.startsWith('/#')) return `/${language}${path.slice(1)}`;
    return `/${language}${path}`;
};

// Removes a leading language segment: '/nl/privacy' → '/privacy', '/nl' → '/'
export const stripLanguage = (pathname: string) => {
    const [, first, ...rest] = pathname.split('/');
    return isLanguage(first) ? `/${rest.join('/')}` : pathname;
};

// Canonical URL plus one hreflang link per language for a page that exists in every language
export const languageAlternates = (language: Language, path = '/') => ({
    canonical: localePath(language, path),
    languages: {
        ...Object.fromEntries(LANGUAGES.map(({ code }) => [code, localePath(code, path)])),
        'x-default': localePath(DEFAULT_LANGUAGE, path),
    },
});

// The same alternates as absolute URLs, the form sitemaps need
export const sitemapAlternates = (path = '/'): MetadataRoute.Sitemap[number]['alternates'] => ({
    languages: Object.fromEntries(LANGUAGES.map(({ code }) => [code, `${SITE_URL}${localePath(code, path)}`])),
});
