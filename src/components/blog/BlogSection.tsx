'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import type { PostWithMeta } from '@/lib/blog';
import PostSlider from './PostSlider';

// Journal section on the home page; each card opens its post at /blog/[slug]
const BlogSection = ({ posts }: { posts: PostWithMeta[] }) => {
    const { t } = useLanguage();
    if (posts.length === 0) return null;

    return (
        <section id="blog" className="py-24 md:py-32 bg-white/30">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-14 md:mb-16">
                    <p className="text-xs uppercase tracking-[0.3em] text-olive-deep mb-4">{t.blog.subtitle}</p>
                    <h2 className="font-heading text-4xl md:text-5xl font-medium text-primary mb-6">{t.blog.title}</h2>
                    <p className="font-body text-ink-soft max-w-xl mx-auto">{t.blog.description}</p>
                </div>
                <PostSlider posts={posts} />
            </div>
        </section>
    );
};

export default BlogSection;
