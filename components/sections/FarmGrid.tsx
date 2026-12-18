import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { MotionCard, MotionReveal } from '@/components/ui/MotionReveal';

interface InfoGridPageContentProps {
  data?: InfoSectionPageData;
  hideCta?: boolean;
}

export function FarmGrid({ data, hideCta = false }: InfoGridPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-heading">
              {data.introTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text max-w-2xl leading-relaxed">
              {data.introSubtitle}
            </p>
          </div>

          {!hideCta && data.ctaLabel && data.ctaHref && (
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 rounded border-2 border-primary bg-primary hover:bg-primary-hover text-heading px-6 py-3 text-sm font-semibold transition-all self-start sm:self-auto"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          )}
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.items.map((item, idx) => (
              <MotionCard
                key={`${item.id}-${idx}`}
                delay={idx * 0.06}
                className="rounded-md bg-bg-soft border border-border hover:border-primary shadow-[0_8px_24px_rgba(31,30,23,0.06)] overflow-hidden transition-colors flex flex-col"
              >
                {item.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <div className="p-6 space-y-3 flex-1 bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded px-3 py-1 bg-bg-dark text-primary text-xs font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-text">{item.meta}</span>
                  </div>
                  <h3 className="text-xl font-bold text-heading">{item.title}</h3>
                  <p className="text-sm text-text leading-relaxed">{item.description}</p>
                  <ul className="space-y-2 pt-2">
                    {item.points.map((pt, i) => (
                      <li
                        key={`${i}-${pt}`}
                        className="flex items-start gap-2 text-xs sm:text-sm text-heading"
                      >
                        <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
