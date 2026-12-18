import Image from 'next/image';
import Link from 'next/link';
import { FaSeedling } from 'react-icons/fa6';
import { FiChevronRight } from 'react-icons/fi';
import { PageBannerData } from '@/types/templates.types';

interface BreadcrumbProps {
  data?: PageBannerData;
}

export function Breadcrumb({ data }: BreadcrumbProps) {
  if (!data) return null;

  const pageName = data.paths[data.paths.length - 1]?.label || `${data.title} ${data.titleAccent}`;

  return (
    <section className="relative w-full min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] flex items-center overflow-hidden bg-bg-dark">
      {data.bgImage && (
        <Image
          src={data.bgImage}
          alt={data.bgImageAlt || pageName}
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
      )}
      <div className="absolute inset-0 bg-bg-dark/35" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 pb-10 pt-8">
        <div className="max-w-2xl">
          <FaSeedling className="w-7 h-7 text-primary mb-3" aria-hidden="true" />

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.08] tracking-[-0.03em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
            {pageName}
          </h1>

          <nav
            aria-label={data.eyebrow}
            className="mt-3 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/90 font-medium"
          >
            {data.paths.map((item, idx) => (
              <span key={`${item.id}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <FiChevronRight className="w-3.5 h-3.5 text-primary" />}
                {item.href ? (
                  <Link href={item.href} className="hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-primary font-semibold">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>

      {/* Giant Yellow Script Word Overlapping Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-1 sm:bottom-2 right-6 sm:right-16 lg:right-28 z-10 font-serif-italic text-6xl sm:text-7xl lg:text-[104px] font-bold text-primary leading-none"
      >
        {data.eyebrow}
      </div>

      {/* White Torn / Brush Edge Bottom Divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-5 sm:h-7 lg:h-8 z-20 text-white fill-current pointer-events-none"
      >
        <path d="M0,36 L0,20 L18,22 L36,15 L58,21 L82,14 L106,19 L132,12 L158,20 L184,13 L212,21 L240,14 L268,20 L296,11 L324,19 L354,14 L382,22 L412,13 L442,19 L472,12 L502,20 L534,15 L566,22 L598,13 L630,20 L662,12 L694,19 L726,14 L758,21 L790,12 L822,19 L854,14 L886,21 L918,13 L950,20 L982,12 L1014,19 L1046,14 L1078,22 L1110,13 L1142,20 L1174,12 L1206,19 L1238,14 L1270,21 L1302,13 L1334,20 L1366,14 L1398,21 L1420,16 L1440,20 L1440,36 Z" />
      </svg>
    </section>
  );
}
