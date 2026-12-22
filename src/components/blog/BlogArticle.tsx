'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { localePath } from '@/lib/i18n';
import type { PostSummary, PostWithMeta } from '@/lib/blog';
import { QUIET_RITUAL } from '@/lib/products';
import { PostMeta } from './PostCard';
import PostSlider from './PostSlider';

const linkClass = 'text-olive-deep underline decoration-olive/40 underline-offset-4 hover:decoration-olive transition-colors';

const bodyComponents: PortableTextComponents = {
    block: {
        normal: ({ children }) => <p className="mb-6">{children}</p>,
        h2: ({ children }) => <h2 className="font-heading text-2xl md:text-3xl font-medium text-primary mt-14 mb-5">{children}</h2>,
        h3: ({ children }) => <h3 className="font-heading text-xl md:text-2xl font-medium lining-nums text-primary mt-10 mb-4">{children}</h3>,
        blockquote: ({ children }) => (
            <blockquote className="font-heading italic text-2xl text-primary border-l-2 border-olive pl-6 my-10">{children}</blockquote>
        ),
    },
    list: {
        number: ({ children }) => <ol className="list-decimal pl-6 mb-6 space-y-2 marker:text-olive">{children}</ol>,
        bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-olive">{children}</ul>,
    },
    marks: {
        link: ({ value, children }) => {
            const href: string = value?.href ?? '#';
            return /^https?:\/\//.test(href) ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {children}
                </a>
            ) : (
                <SiteLink href={href}>{children}</SiteLink>
            );
        },
    },
};

// Links to the site inside a post ('/#products') open in the reader's language
function SiteLink({ href, children }: { href: string; children: React.ReactNode }) {
    const { language } = useLanguage();
    return (
        <Link href={localePath(language, href)} className={linkClass}>
            {children}
        </Link>
    );
}

const ProductCard = () => {
    const { language, t } = useLanguage();
    const { addItem, openCart } = useCart();
    const price = new Intl.NumberFormat(language, { style: 'currency', currency: 'EUR' }).format(QUIET_RITUAL.unitAmount / 100);

    return (
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 sm:gap-8 p-4 sm:p-5 rounded-3xl bg-white/40 border border-olive/15">
            <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden shrink-0">
                <Image src={QUIET_RITUAL.images[0]} alt={QUIET_RITUAL.name} fill sizes="112px" className="object-cover" />
            </div>
            {/* On phones the button takes its own row: its label is too long to sit beside the photo in most languages */}
            <div className="contents sm:flex flex-1 items-center justify-between gap-4">
                <div className="flex-1 sm:flex-initial">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-olive-deep mb-1">{t.products.product_subtitle}</p>
                    <p className="font-heading text-2xl text-primary">{QUIET_RITUAL.name}</p>
                    <p className="font-body text-sm text-ink-muted lining-nums">
                        {price} · {QUIET_RITUAL.weight}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        addItem(QUIET_RITUAL.id);
                        openCart();
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap bg-olive text-foam rounded-full text-xs uppercase tracking-[0.2em] hover:bg-olive-deep transition-colors duration-300"
                >
                    <ShoppingBag className="w-4 h-4" />
                    {t.products.add_to_cart}
                </button>
            </div>
        </div>
    );
};

const BlogArticle = ({ post, morePosts }: { post: PostWithMeta; morePosts: PostSummary[] }) => {
    const { language, t } = useLanguage();

    return (
        <article className="pt-36 pb-24">
            <header className="container mx-auto px-6 max-w-2xl">
                <Link
                    href={localePath(language, '/#blog')}
                    className="inline-flex items-center gap-2 text-sm font-body text-ink-muted hover:text-olive transition-colors mb-10 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    {t.blog.back}
                </Link>
                <PostMeta post={post} showLanguage className="text-olive-deep mb-5" />
                <h1 lang={post.language} className="font-heading text-4xl md:text-5xl font-medium text-primary leading-tight mb-6">
                    {post.title}
                </h1>
                <p lang={post.language} className="font-body italic text-lg text-ink-soft leading-relaxed">
                    {post.excerpt}
                </p>
            </header>

            <div className="container mx-auto px-6 max-w-4xl my-12 md:my-16">
                <div
                    className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-olive/10"
                    style={{ aspectRatio: post.coverImage.aspectRatio }}
                >
                    <Image
                        src={post.coverImage.src}
                        alt={post.coverImage.alt}
                        fill
                        sizes="(min-width: 896px) 848px, 100vw"
                        style={{ objectPosition: post.coverImage.position }}
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            <div lang={post.language} className="container mx-auto px-6 max-w-2xl font-body text-[17px] md:text-lg leading-[1.8] text-ink-soft">
                <PortableText value={post.body} components={bodyComponents} />
            </div>

            <div className="container mx-auto px-6 max-w-2xl mt-14">
                <ProductCard />
            </div>

            {morePosts.length > 0 && (
                <section className="container mx-auto px-6 max-w-6xl mt-24">
                    <h2 className="text-xs uppercase tracking-[0.3em] text-olive-deep text-center mb-10">{t.blog.more_posts}</h2>
                    <PostSlider posts={morePosts} />
                </section>
            )}
        </article>
    );
};

export default BlogArticle;
