'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AgricultureHeroData } from '@/types/templates.types';

interface HeroProps {
  data?: AgricultureHeroData;
}

export function Hero({ data }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = data?.slides ?? [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!data || slides.length === 0) return null;

  const current = slides[activeIndex] ?? slides[0];

  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center justify-center overflow-hidden hero-surface">
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority={idx === 0}
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-0 bg-bg-dark/40" />
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-16 text-center">
        <p className="font-serif-italic text-6xl sm:text-8xl lg:text-[132px] font-bold leading-[0.88] tracking-[-0.02em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
          {current.title}
        </p>

        <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base lg:text-lg font-medium text-white/95 leading-relaxed">
          {current.subtitle}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href={current.ctaHref}
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-12 py-3.5 text-sm sm:text-base font-semibold text-heading transition-all shadow-lg"
          >
            {current.ctaLabel}
          </Link>
        </div>
      </div>

      {/* Bottom-left slider dots only */}
      {slides.length > 1 && (
        <div className="absolute bottom-0 left-0 z-20 bg-white px-5 py-4 flex items-center gap-2.5">
          {slides.map((slide, idx) => (
            <button
              key={`${slide.id}-dot-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={slide.title}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'bg-primary scale-125' : 'bg-border-strong hover:bg-text-muted'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
