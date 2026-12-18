'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';
import { AgricultureTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data?: AgricultureTestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!data || data.items.length === 0) return null;

  const current = data.items[activeIndex] ?? data.items[0];

  return (
    <section className="w-full bg-bg-soft border-y border-border py-8 lg:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {data.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {data.heading}
          </h2>
        </div>

        <div className="bg-white rounded-md border border-border shadow-[0_12px_32px_rgba(31,30,23,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52">
                <div className="relative w-full h-full rounded-md overflow-hidden shadow-[0_10px_24px_rgba(31,30,23,0.1)]">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 w-11 h-11 rounded-full bg-primary text-bg-dark flex items-center justify-center shadow-md"
                >
                  <FaQuoteLeft className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <p className="text-base sm:text-lg lg:text-xl font-medium leading-[1.75] text-heading">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-warm">
                <div>
                  <p className="text-base font-bold text-heading">{current.author}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text mt-0.5">
                    {current.role}
                  </p>
                </div>

                {data.items.length > 1 && (
                  <div className="flex items-center gap-2.5">
                    {data.items.map((item, idx) => (
                      <button
                        key={`${item.id}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={item.author}
                        className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex
                            ? 'bg-primary scale-110'
                            : 'bg-border-strong hover:bg-text-muted'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
