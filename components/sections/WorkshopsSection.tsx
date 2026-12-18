import Image from 'next/image';
import Link from 'next/link';
import { FiCalendar, FiCheck, FiMapPin, FiUser } from 'react-icons/fi';
import { AgricultureWorkshopsData } from '@/types/templates.types';

interface WorkshopsSectionProps {
  data?: AgricultureWorkshopsData;
}

export function WorkshopsSection({ data }: WorkshopsSectionProps) {
  if (!data || data.items.length === 0) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-10">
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

        <div className="space-y-6">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="rounded-md bg-bg-soft border border-border hover:border-primary overflow-hidden transition-colors grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 relative min-h-[220px] lg:min-h-full">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded bg-bg-dark text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {item.season}
                </span>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-text">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5 text-primary-dark" />
                      {item.schedule}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-primary-dark" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiUser className="w-3.5 h-3.5 text-primary-dark" />
                      {item.instructor}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-heading leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-text leading-relaxed">
                    {item.description}
                  </p>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-heading mb-2">
                      {data.topicsLabel}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {item.topics.map((topic, tIdx) => (
                        <li
                          key={`${item.id}-tp-${tIdx}`}
                          className="flex items-start gap-2 text-xs sm:text-sm text-heading"
                        >
                          <FiCheck className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-border-warm flex justify-end">
                  <Link
                    href={item.ctaHref}
                    className="inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-6 py-2.5 text-sm font-semibold text-heading transition-colors"
                  >
                    {item.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

