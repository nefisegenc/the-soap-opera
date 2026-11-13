'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { PostWithMeta } from '@/lib/blog';
import PostCard from './PostCard';

// Two cards side by side on desktop, one with a peek of the next on phones; swipe or use the arrows
const PostSlider = ({ posts }: { posts: PostWithMeta[] }) => {
    const { t } = useLanguage();
    const trackRef = useRef<HTMLUListElement>(null);
    const [canScroll, setCanScroll] = useState({ prev: false, next: false });

    const updateArrows = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setCanScroll({
            prev: track.scrollLeft > 4,
            next: track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
        });
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        updateArrows();
        const observer = new ResizeObserver(updateArrows);
        observer.observe(track);
        return () => observer.disconnect();
    }, [updateArrows, posts.length]);

    const scrollByCard = (direction: 1 | -1) => {
        const track = trackRef.current;
        const card = track?.firstElementChild as HTMLElement | null;
        if (!track || !card) return;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
    };

    // Fewer cards than fit: center them and skip the arrows
    const fits = posts.length <= 2;

    return (
        <div>
            <ul
                ref={trackRef}
                onScroll={updateArrows}
                className={`flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${posts.length === 1 ? 'justify-center' : fits ? 'md:justify-center' : ''}`}
            >
                {posts.map((post) => (
                    <li
                        key={post.slug}
                        className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[calc((100%-1.5rem)/2)] aspect-[4/5] sm:aspect-[4/3]"
                    >
                        <PostCard post={post} />
                    </li>
                ))}
            </ul>

            {(canScroll.prev || canScroll.next) && (
                <div className="flex justify-end gap-3 mt-8">
                    <button
                        type="button"
                        onClick={() => scrollByCard(-1)}
                        disabled={!canScroll.prev}
                        aria-label={t.blog.previous}
                        className="w-11 h-11 rounded-full border border-primary/25 text-primary flex items-center justify-center hover:bg-olive hover:border-olive hover:text-foam transition-colors disabled:opacity-30 disabled:pointer-events-none"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollByCard(1)}
                        disabled={!canScroll.next}
                        aria-label={t.blog.next}
                        className="w-11 h-11 rounded-full border border-primary/25 text-primary flex items-center justify-center hover:bg-olive hover:border-olive hover:text-foam transition-colors disabled:opacity-30 disabled:pointer-events-none"
                    >
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default PostSlider;
