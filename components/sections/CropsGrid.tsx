import Image from 'next/image';
import { FiCheckCircle } from 'react-icons/fi';
import { ProgramsPageData, ServicesData } from '@/types/templates.types';

interface CropsGridProps {
  servicesData?: ServicesData;
  pageData?: ProgramsPageData;
}

export function CropsGrid({ servicesData, pageData }: CropsGridProps) {
  if (!servicesData || !pageData || servicesData.items.length === 0) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-10 lg:space-y-14">
        <div className="max-w-2xl">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {servicesData.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {servicesData.titleWhite} {servicesData.titleAccent}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-text leading-relaxed">
            {servicesData.subtitle}
          </p>
        </div>

        <div className="space-y-10 lg:space-y-14">
          {servicesData.items.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={`${item.id}-${idx}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden shadow-[0_12px_32px_rgba(31,30,23,0.1)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-bg-dark text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      {item.level}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-text">
                      {item.duration} &bull; {item.affiliation}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-heading leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-base text-text leading-[1.85]">
                    {item.overview || item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {item.highlights.map((hl, hIdx) => (
                        <li
                          key={`${item.id}-hl-${hIdx}`}
                          className="flex items-start gap-2.5 text-sm text-heading"
                        >
                          <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
