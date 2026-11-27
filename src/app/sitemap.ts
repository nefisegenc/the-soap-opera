import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/blog';
import { DEFAULT_LANGUAGE, LANGUAGES, SITE_URL, isLanguage, localePath, sitemapAlternates } from '@/lib/i18n';

// Every language version of each page, each one listing the others, plus each post in its own language
export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ['/', '/privacy', '/cookies', '/kvkk'].flatMap((path) =>
        LANGUAGES.map(({ code }) => ({
            url: `${SITE_URL}${localePath(code, path)}`,
            changeFrequency: 'weekly' as const,
            priority: path === '/' ? 1 : 0.3,
            alternates: sitemapAlternates(path),
        })),
    );

    const posts = getPosts().map((post) => ({
        url: `${SITE_URL}${localePath(isLanguage(post.language) ? post.language : DEFAULT_LANGUAGE, `/blog/${post.slug}`)}`,
        lastModified: post.publishedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    return [...pages, ...posts];
}
