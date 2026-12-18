import Image from 'next/image';
import { FiCheckCircle } from 'react-icons/fi';
import { AgricultureGuidesData } from '@/types/templates.types';

interface FarmingGuidesSectionProps {
  data?: AgricultureGuidesData;
}

export function FarmingGuidesSection({ data }: FarmingGuidesSectionProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        {/* Intro + Featured Field Handbook */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-md bg-bg-soft border border-border p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-5 relative aspect-[16/11] w-full rounded-md overflow-hidden shadow-[0_10px_28px_rgba(31,30,23,0.1)]">
            <Image
              src={data.featuredImage}
              alt={data.featuredImageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded bg-bg-dark text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {data.featuredLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-heading leading-tight">
              {data.featuredTitle}
            </h2>
            <p className="text-sm sm:text-base text-text leading-relaxed">
              {data.featuredDescription}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {data.featuredPoints.map((pt, idx) => (
                <li
                  key={`fg-pt-${idx}`}
                  className="flex items-start gap-2 text-xs sm:text-sm font-medium text-heading"
                >
                  <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {data.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {data.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-text leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Column Practical Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="group rounded-md bg-white border border-border hover:border-primary shadow-[0_8px_24px_rgba(31,30,23,0.06)] overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-4 rounded bg-bg-dark text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {item.topic}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text">
                    {item.season}
                  </p>
                  <h3 className="text-lg font-bold text-heading leading-snug">{item.title}</h3>
                  <p className="text-sm text-text leading-relaxed">{item.summary}</p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-border-warm">
                  {item.tips.map((tip, tIdx) => (
                    <li
                      key={`${item.id}-tip-${tIdx}`}
                      className="flex items-start gap-2 text-xs sm:text-sm text-heading"
                    >
                      <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

