'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { localePath } from '@/lib/i18n';
import type { PostSummary } from '@/lib/blog';

type PostMetaProps = {
    post: PostSummary;
    className?: string;
    // Name the post's language when it differs from the one the visitor reads the site in
    showLanguage?: boolean;
};

export const PostMeta = ({ post, className = '', showLanguage = false }: PostMetaProps) => {
    const { language, t } = useLanguage();
    const date = new Intl.DateTimeFormat(language, { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(`${post.publishedAt}T12:00:00`),
    );
    const postLanguage =
        showLanguage && post.language !== language
            ? new Intl.DisplayNames([post.language], { type: 'language' }).of(post.language)
            : undefined;
    return (
        <p className={`text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.2em] lining-nums ${className}`}>
            <time dateTime={post.publishedAt}>{date}</time>
            <span aria-hidden="true"> · </span>
            {t.blog.reading_time.replace('{minutes}', String(post.readingMinutes))}
            {postLanguage && (
                <>
                    <span aria-hidden="true"> · </span>
                    <span lang={post.language}>{postLanguage}</span>
                </>
            )}
        </p>
    );
};

// Photo card with the title laid over the top, where product photos leave empty space above the soap.
// Tints at both ends keep the text readable on bright photos.
const PostCard = ({ post }: { post: PostSummary }) => {
    const { language, t } = useLanguage();
    const { src, alt, card } = post.coverImage;
    return (
        <Link href={localePath(language, `/blog/${post.slug}`)} className="group relative block h-full overflow-hidden rounded-3xl bg-primary">
            <Image
                src={card?.src ?? src}
                alt={alt}
                fill
                sizes="(min-width: 768px) 560px, 85vw"
                style={{ '--card-position': card?.position } as React.CSSProperties}
                className="object-cover object-top lg:object-[var(--card-position,50%_42%)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-primary/80 via-primary/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-primary/90 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 text-foam">
                <div>
                    <PostMeta post={post} className="text-foam/90 mb-3" />
                    <h2 lang={post.language} className="font-heading text-xl sm:text-2xl xl:text-3xl font-medium leading-tight">
                        {post.title}
                    </h2>
                </div>
                <div className="pt-4 border-t border-foam/30 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.2em]">{t.blog.read}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
            </div>
        </Link>
    );
};

export default PostCard;
