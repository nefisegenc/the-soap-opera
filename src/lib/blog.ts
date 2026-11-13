// Blog posts for the Journal. Bodies use Portable Text, the format Sanity stores rich text in,
// so the same rendering works once posts move into the CMS.
import type { PortableTextBlock } from '@portabletext/types';
import { POSTS } from '@/content/posts';

export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    // ISO date (YYYY-MM-DD)
    publishedAt: string;
    // Language the post is written in; the site chrome around it follows the visitor's language
    language: string;
    coverImage: { src: string; alt: string };
    body: PortableTextBlock[];
};

export type PostWithMeta = Post & { readingMinutes: number };

const WORDS_PER_MINUTE = 200;

const countWords = (body: PortableTextBlock[]) =>
    body.reduce((total, block) => {
        const children = Array.isArray(block.children) ? block.children : [];
        const text = children.map((child) => (typeof child.text === 'string' ? child.text : '')).join(' ');
        return total + text.split(/\s+/).filter(Boolean).length;
    }, 0);

const withMeta = (post: Post): PostWithMeta => ({
    ...post,
    readingMinutes: Math.max(1, Math.round(countWords(post.body) / WORDS_PER_MINUTE)),
});

// Newest first
export const getPosts = (): PostWithMeta[] =>
    [...POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map(withMeta);

export const getPost = (slug: string) => getPosts().find((post) => post.slug === slug);
