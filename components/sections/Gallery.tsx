'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { AgricultureGalleryData } from '@/types/templates.types';

interface GalleryProps {
  data?: AgricultureGalleryData;
  isFullPage?: boolean;
}

export function Gallery({ data, isFullPage = false }: GalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);

  const items = data?.items ?? [];

  useEffect(() => {
    if (lightboxIdx === null || items.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, items.length]);

  if (!data || items.length === 0) return null;

  const displayedItems = isFullPage ? items.slice(0, visibleCount) : items.slice(0, 4);
  const hasMore = visibleCount < items.length;
  const activeLightboxItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section className="relative w-full bg-white pt-4 pb-8 lg:pt-6 lg:pb-12 overflow-hidden">
      {data.watermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-4 lg:right-12 font-serif-italic text-[96px] sm:text-[140px] lg:text-[180px] font-bold leading-[0.85] text-bg-soft"
        >
          {data.watermark}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-10">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {data.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {data.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedItems.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative h-[340px] lg:h-[400px] rounded-md overflow-hidden text-left cursor-pointer shadow-[0_10px_28px_rgba(31,30,23,0.08)]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/85 via-bg-dark/15 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 z-10">
                <p className="font-serif-italic text-2xl font-bold text-primary">
                  {item.category}
                </p>
                <h3 className="text-xl font-bold text-white leading-snug">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-4">
          {!isFullPage ? (
            <Link
              href={data.ctaHref}
              className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-heading transition-colors"
            >
              {data.ctaLabel}
            </Link>
          ) : hasMore ? (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 4)}
              className="inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-8 py-3.5 text-sm font-semibold text-heading transition-colors cursor-pointer"
            >
              {data.loadMoreLabel}
            </button>
          ) : (
            <span className="inline-flex items-center justify-center rounded border border-border bg-bg-soft px-8 py-3.5 text-sm font-semibold text-text">
              {data.noMoreLabel}
            </span>
          )}
        </div>
      </div>

      {activeLightboxItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[70] bg-bg-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-bg-dark rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={data.closeLabel}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full">
              <Image
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <div className="p-5 flex items-center justify-between gap-4 bg-bg-dark text-white">
              <div>
                <p className="font-serif-italic text-xl font-bold text-primary">
                  {activeLightboxItem.category}
                </p>
                <p className="text-lg font-bold text-white">{activeLightboxItem.title}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
                  aria-label={data.prevLabel}
                  className="w-10 h-10 rounded border border-primary text-white hover:bg-primary hover:text-heading flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                  aria-label={data.nextLabel}
                  className="w-10 h-10 rounded border border-primary text-white hover:bg-primary hover:text-heading flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
