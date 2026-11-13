import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPost, getPosts } from '@/lib/blog';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    return {
        title: `${post.title} · The Soap Opera`,
        description: post.excerpt,
        openGraph: {
            type: 'article',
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
