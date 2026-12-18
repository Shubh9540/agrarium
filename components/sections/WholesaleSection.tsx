import Link from 'next/link';
import { FiCheckCircle } from 'react-icons/fi';
import { AgricultureWholesaleData } from '@/types/templates.types';

interface WholesaleSectionProps {
  data?: AgricultureWholesaleData;
}

export function WholesaleSection({ data }: WholesaleSectionProps) {
  if (!data) return null;

  return (
    <>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.tiers.map((tier, idx) => (
              <div
                key={`${tier.id}-${idx}`}
                className="rounded-md bg-bg-soft border border-border hover:border-primary p-6 sm:p-7 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-4">
                  <span className="inline-block rounded bg-bg-dark text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {tier.badge}
                  </span>

                  <h3 className="text-xl font-bold text-heading">{tier.title}</h3>

                  <p className="text-sm text-text leading-relaxed">{tier.description}</p>

                  <ul className="space-y-2.5 pt-2 border-t border-border">
                    {tier.points.map((pt, pIdx) => (
                      <li
                        key={`${tier.id}-pt-${pIdx}`}
                        className="flex items-start gap-2.5 text-sm text-heading"
                      >
                        <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={tier.ctaHref}
                  className="mt-6 w-full inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-5 py-3 text-sm font-semibold text-heading transition-colors"
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-bg-soft border-y border-border py-8 lg:py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-heading">{data.stepsTitle}</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border pt-6">
            {data.steps.map((step, idx) => (
              <div key={`${step.id}-${idx}`} className="space-y-2">
                <span className="font-serif-italic text-4xl font-bold text-primary leading-none block">
                  {step.stepNumber}
                </span>
                <h4 className="text-lg font-bold text-heading">{step.title}</h4>
                <p className="text-sm text-text leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

