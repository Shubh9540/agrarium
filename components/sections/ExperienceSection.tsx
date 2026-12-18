'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlay } from 'react-icons/fa';
import { FiCheck, FiX } from 'react-icons/fi';
import { AgricultureExperienceData } from '@/types/templates.types';

interface ExperienceSectionProps {
  data?: AgricultureExperienceData;
}

export function ExperienceSection({ data }: ExperienceSectionProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoOpen]);

  if (!data) return null;

  return (
    <section id="experience" className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
                {data.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
                {data.heading}
              </h2>
            </div>

            <p className="text-base leading-[1.85] text-text">
              {data.description}
            </p>

            <ul className="space-y-4">
              {data.checklist.map((item, idx) => (
                <li key={`${item.id}-${idx}`} className="flex items-start gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-white shadow-[0_6px_18px_rgba(31,30,23,0.1)] border border-border-warm flex items-center justify-center text-primary mt-0.5">
                    <FiCheck className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  <span className="text-base font-medium text-heading leading-relaxed pt-1">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-heading transition-colors"
              >
                {data.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] w-full rounded-tl-[6px] rounded-tr-[6px] rounded-br-[6px] rounded-bl-[56px] overflow-hidden shadow-[0_16px_40px_rgba(31,30,23,0.12)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label={data.videoTitle}
                className="absolute inset-0 flex items-center justify-center group cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-white group-hover:bg-primary text-heading flex items-center justify-center shadow-xl transition-colors">
                  <FaPlay className="w-4 h-4 ml-1" />
                </span>
              </button>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-primary rounded px-6 py-5 shadow-lg inline-block">
              <p className="font-serif-italic text-5xl font-bold text-heading leading-none">
                {data.statValue}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-heading">
                {data.statLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[80] bg-bg-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-bg-dark rounded-md overflow-hidden shadow-2xl border border-dark-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-dark-border">
              <p className="text-sm sm:text-base font-bold text-white">{data.videoTitle}</p>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label={data.closeLabel}
                className="w-9 h-9 rounded-full bg-white/90 hover:bg-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={data.videoEmbedUrl}
                title={data.videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
