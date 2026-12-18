'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { AgricultureProductsData } from '@/types/templates.types';

interface ProductsSectionProps {
  data?: AgricultureProductsData;
}

export function ProductsSection({ data }: ProductsSectionProps) {
  const [page, setPage] = useState(0);

  if (!data || data.items.length === 0) return null;

  const visibleCount = 4;
  const isSlider = data.items.length > visibleCount;
  const totalPages = isSlider ? Math.ceil(data.items.length / visibleCount) : 1;
  const currentItems = isSlider
    ? data.items.slice(page * visibleCount, page * visibleCount + visibleCount)
    : data.items;

  return (
    <section id="products" className="w-full bg-bg-soft py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading max-w-xl">
              {data.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {data.stats.map((stat, idx) => (
              <div key={`${stat.id}-${idx}`}>
                <p className="font-serif-italic text-5xl sm:text-6xl font-bold text-primary leading-none">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-heading">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="group bg-white rounded-md overflow-hidden shadow-[0_8px_24px_rgba(31,30,23,0.06)] flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-4 bg-bg-dark text-primary font-serif-italic text-xl font-bold px-3.5 py-1 rounded">
                  {item.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-heading leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm text-text leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={data.ctaHref}
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-heading transition-colors"
          >
            {data.ctaLabel}
          </Link>

          {isSlider && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                aria-label={data.prevLabel}
                className="w-10 h-10 rounded border border-border-strong bg-white hover:bg-primary hover:border-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={`prod-dot-${idx}`}
                    type="button"
                    onClick={() => setPage(idx)}
                    aria-label={`${data.eyebrow} ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === page ? 'bg-primary scale-125' : 'bg-border-strong'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                aria-label={data.nextLabel}
                className="w-10 h-10 rounded border border-border-strong bg-white hover:bg-primary hover:border-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

