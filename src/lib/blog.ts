// Blog posts for the Journal. Bodies use Portable Text, the format Sanity stores rich text in,
// so the same rendering works once posts move into the CMS.
import type { PortableTextBlock } from '@portabletext/types';
import { POSTS } from '@/content/posts';
import { DEFAULT_LANGUAGE, localePath, type Language } from '@/lib/i18n';

export type Post = {
    slug: string;
    // Shared by the versions of one post in different languages; a post in a single language doesn't need it
    translationKey?: string;
    title: string;
    // Title for search results and browser tabs, when it differs from the heading on the page
    seoTitle?: string;
    excerpt: string;
    // ISO date (YYYY-MM-DD)
    publishedAt: string;
    // Language the post is written in; the site chrome around it follows the visitor's language
    language: Language;
    coverImage: {
        src: string;
        alt: string;
        // CSS aspect-ratio and object-position on the post page, when a centered 16/10 crop cuts into the picture
        aspectRatio?: string;
        position?: string;
        // Photo for the card, when the cover has words on it that would clash with the card's own title
        card?: { src: string; position: string };
    };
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

// Every post in every language it is written in, newest first
export const getAllPosts = (): PostWithMeta[] =>
    [...POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map(withMeta);

export const getPost = (slug: string) => getAllPosts().find((post) => post.slug === slug);

// The same post in each language it is written in, itself included
export const getVersions = (post: Post) => {
    const key = ({ translationKey, slug }: Post) => translationKey ?? slug;
    return getAllPosts().filter((other) => key(other) === key(post));
};

// The version a visitor reads: their own language, or English when there is none
export const getVersionFor = (post: Post, language: Language) => {
    const versions = getVersions(post);
    return (
        versions.find((version) => version.language === language) ??
        versions.find((version) => version.language === DEFAULT_LANGUAGE) ??
        versions[0]
    );
};

// Only what the cards show, so the home page doesn't carry the full text of every post
const summarize = ({ slug, title, publishedAt, language, coverImage, readingMinutes }: PostWithMeta) => ({
    slug,
    title,
    publishedAt,
    language,
    coverImage,
    readingMinutes,
});

export type PostSummary = ReturnType<typeof summarize>;

// The journal as a visitor sees it: each post once, in the version they read
export const getPosts = (language: Language): PostSummary[] =>
    getAllPosts()
        .filter((post) => getVersionFor(post, language).slug === post.slug)
        .map(summarize);

// A post's main URL, under the language it is written in
export const postPath = (post: Post) => localePath(post.language, `/blog/${post.slug}`);
