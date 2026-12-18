import Image from 'next/image';
import Link from 'next/link';
import { FaAppleWhole, FaSeedling, FaTractor, FaWheatAwn } from 'react-icons/fa6';
import { AgricultureBenefitsDarkData } from '@/types/templates.types';

interface BenefitsDarkProps {
  data?: AgricultureBenefitsDarkData;
}

function renderBenefitIcon(iconName: string) {
  switch (iconName) {
    case 'FaTractor':
      return <FaTractor className="w-8 h-8 text-primary" />;
    case 'FaWheatAwn':
      return <FaWheatAwn className="w-8 h-8 text-primary" />;
    default:
      return <FaAppleWhole className="w-8 h-8 text-primary" />;
  }
}

export function BenefitsDark({ data }: BenefitsDarkProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-dark text-white py-10 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-md overflow-hidden">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="hidden sm:flex absolute -bottom-4 -left-4 w-20 h-20 rounded-md bg-primary text-bg-dark items-center justify-center shadow-xl">
              <FaSeedling className="w-9 h-9" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
                {data.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                {data.heading}
              </h2>
            </div>

            <p className="text-base leading-[1.85] text-white/80 max-w-2xl">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {data.features.map((feat, idx) => (
                <div key={`${feat.id}-${idx}`} className="space-y-3">
                  <div>{renderBenefitIcon(feat.icon)}</div>
                  <h3 className="text-base font-bold text-white leading-snug">{feat.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-white hover:text-heading transition-colors"
              >
                {data.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

