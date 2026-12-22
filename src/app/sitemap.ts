import type { MetadataRoute } from 'next';
import { getAllPosts, getVersions, postPath } from '@/lib/blog';
import { LANGUAGES, SITE_URL, localePath, sitemapAlternates } from '@/lib/i18n';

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

    const posts = getAllPosts().map((post) => ({
        url: `${SITE_URL}${postPath(post)}`,
        lastModified: post.publishedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
            languages: Object.fromEntries(getVersions(post).map((version) => [version.language, `${SITE_URL}${postPath(version)}`])),
        },
    }));

    return [...pages, ...posts];
}
