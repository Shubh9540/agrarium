import Link from 'next/link';
import { AgricultureAboutData } from '@/types/templates.types';

interface AboutUsProps {
  data?: AgricultureAboutData;
  hideButton?: boolean;
}

export function AboutUs({ data, hideButton = false }: AboutUsProps) {
  if (!data) return null;

  return (
    <section id="about" className="w-full bg-white pt-8 pb-4 lg:pt-10 lg:pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary leading-tight">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
              {data.heading}
            </h2>
            {!hideButton && (
              <div className="pt-2">
                <Link
                  href={data.ctaHref}
                  className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-heading transition-colors"
                >
                  {data.ctaLabel}
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg font-semibold text-heading leading-relaxed">
              {data.leadParagraph}
            </p>
            <p className="text-base leading-[1.85] text-text">
              {data.bodyParagraph}
            </p>

            <div className="pt-2">
              <p className="font-serif-italic text-3xl font-bold text-heading">
                {data.signatureName}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-text">
                {data.signatureRole}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
