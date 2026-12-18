'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { AffiliationsData } from '@/types/templates.types';

interface CertificationsProps {
  data?: AffiliationsData;
}

export function Certifications({ data }: CertificationsProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = data?.partners ?? [];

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

  const activeCert = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-10 max-w-2xl">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {data.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {data.titleWhite} {data.titleAccent}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-text leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className="group rounded-md bg-bg-soft border border-border hover:border-primary overflow-hidden shadow-[0_8px_24px_rgba(31,30,23,0.06)] flex flex-col justify-between transition-colors"
            >
              <div>
                {partner.logo && (
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-white cursor-pointer block"
                    aria-label={partner.name}
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )}

                <div className="p-5">
                  <span className="inline-block rounded px-2.5 py-1 bg-bg-dark text-primary text-xs font-bold uppercase tracking-wider">
                    {partner.shortCode}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-heading leading-snug">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-text leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeCert && activeCert.logo && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[70] bg-bg-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-bg-dark rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={activeCert.name}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-bg-soft">
              <Image
                src={activeCert.logo}
                alt={activeCert.name}
                fill
                unoptimized
                className="object-contain"
              />
            </div>

            <div className="p-5 flex items-center justify-between gap-4 bg-bg-dark text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {activeCert.shortCode}
                </p>
                <p className="text-lg font-bold text-white">{activeCert.name}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
                  aria-label={activeCert.category}
                  className="w-10 h-10 rounded border border-primary text-white hover:bg-primary hover:text-heading flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                  aria-label={activeCert.recognition}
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
