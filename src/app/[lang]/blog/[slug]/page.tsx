import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPost, getPosts } from '@/lib/blog';
import { DEFAULT_LANGUAGE, isLanguage, localePath } from '@/lib/i18n';

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

// Each post exists under every language prefix (the menus follow the visitor's language)
export function generateStaticParams() {
    return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    // The text is the same under every prefix, so search engines index only the post's own language
    const postLanguage = isLanguage(post.language) ? post.language : DEFAULT_LANGUAGE;
    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: localePath(postLanguage, `/blog/${post.slug}`) },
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
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();

    const morePosts = getPosts()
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
