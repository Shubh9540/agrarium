import Image from 'next/image';
import { AgricultureAboutPageIntroData } from '@/types/templates.types';

interface AboutPageIntroProps {
  data?: AgricultureAboutPageIntroData;
}

export function AboutPageIntro({ data }: AboutPageIntroProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
                {data.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
                {data.heading}
              </h2>
            </div>

            <p className="text-base font-semibold text-heading leading-relaxed">
              {data.leadParagraph}
            </p>

            <p className="text-base leading-[1.85] text-text">
              {data.bodyParagraph}
            </p>

            {data.stats.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-10 sm:gap-14">
                {data.stats.map((stat, idx) => (
                  <div key={`${stat.id}-${idx}`}>
                    <p className="font-serif-italic text-5xl sm:text-6xl font-bold text-primary leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm font-semibold text-heading">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 relative lg:pl-8">
            <div className="relative aspect-[4/4.2] w-full rounded-md overflow-hidden shadow-[0_14px_36px_rgba(31,30,23,0.1)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Yellow Sprout & Field-Row Accent Overlapping Top-Left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              fill="none"
              className="hidden sm:block absolute top-6 left-0 lg:left-1 w-20 h-20 text-primary pointer-events-none"
            >
              <path
                d="M44 46V20M44 36C33 36 25 27 25 16C36 16 44 24 44 36ZM44 30C55 30 63 21 63 10C52 10 44 18 44 30Z"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 58C28 50 60 50 72 58M22 70C33 63 55 63 66 70"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

