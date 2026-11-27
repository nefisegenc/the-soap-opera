import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, isLanguage, type Language } from '@/lib/i18n';

// Picks a language for a URL without one: the visitor's own earlier choice, then the browser's languages, then English
const preferredLanguage = (request: NextRequest): Language => {
    const chosen = request.cookies.get(LANGUAGE_COOKIE)?.value;
    if (isLanguage(chosen)) return chosen;

    // "nl-NL,nl;q=0.9,en;q=0.8" → ['nl', 'nl', 'en'] in order of preference
    const accepted = (request.headers.get('accept-language') ?? '')
        .split(',')
        .map((part) => {
            const [tag, ...params] = part.trim().split(';');
            const q = params.find((param) => param.trim().startsWith('q='));
            return { code: tag.split('-')[0].toLowerCase(), q: q ? Number(q.trim().slice(2)) : 1 };
        })
        .filter(({ code, q }) => code && q > 0)
        .sort((a, b) => b.q - a.q);
    return accepted.map(({ code }) => code).find(isLanguage) ?? DEFAULT_LANGUAGE;
};

// Every page lives under /en, /nl, …; bare URLs (the home page, QR codes, old links) get the visitor's language
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    if (isLanguage(pathname.split('/')[1])) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLanguage(request)}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // Skip the API, Next.js internals and files (images, icon, robots.txt, sitemap.xml)
    matcher: ['/((?!api|_next|.*\\..*).*)'],
};
