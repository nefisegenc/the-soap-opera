import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogArticle from '@/components/blog/BlogArticle';
import { getAllPosts, getPost, getPosts, getVersionFor, getVersions, postPath } from '@/lib/blog';
import { DEFAULT_LANGUAGE, isLanguage, localePath } from '@/lib/i18n';

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

// Each post exists under every language prefix (the menus follow the visitor's language)
export function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    return {
        // SEO titles are written to the length search results show, so they go without the site name
        title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
        description: post.excerpt,
        // The text is the same under every prefix, so search engines index only the post's own language
        alternates: {
            canonical: postPath(post),
            languages: {
                ...Object.fromEntries(getVersions(post).map((version) => [version.language, postPath(version)])),
                'x-default': postPath(getVersionFor(post, DEFAULT_LANGUAGE)),
            },
        },
        openGraph: {
            type: 'article',
            siteName: 'The Soap Opera',
            title: post.title,
            description: post.excerpt,
            publishedTime: post.publishedAt,
            images: [{ url: post.coverImage.src, alt: post.coverImage.alt }],
        },
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { lang, slug } = await params;
    const post = getPost(slug);
    if (!post || !isLanguage(lang)) notFound();

    // Reached through the language menu or a link without a language: open the version this visitor reads
    const version = getVersionFor(post, lang);
    if (version.slug !== slug) redirect(localePath(lang, `/blog/${version.slug}`));

    const morePosts = getPosts(lang)
        .filter((other) => other.slug !== post.slug)
        .slice(0, 6);

    return (
        <main className="bg-bg-cream min-h-screen">
            <Navbar />
            <BlogArticle post={post} morePosts={morePosts} />
            <Footer />
        </main>
    );
}
