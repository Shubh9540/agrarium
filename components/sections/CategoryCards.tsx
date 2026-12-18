import Image from 'next/image';
import Link from 'next/link';
import { AgricultureCategoriesData } from '@/types/templates.types';

interface CategoryCardsProps {
  data?: AgricultureCategoriesData;
}

export function CategoryCards({ data }: CategoryCardsProps) {
  if (!data || data.items.length === 0) return null;

  return (
    <section className="relative w-full bg-white pt-2 pb-8 lg:pt-4 lg:pb-12 overflow-hidden">
      {data.watermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-serif-italic text-[96px] sm:text-[150px] lg:text-[210px] font-bold leading-[0.85] text-bg-soft -mb-12 lg:-mb-20"
        >
          {data.watermark}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href={item.href}
              className="group relative h-[360px] lg:h-[420px] rounded-md overflow-hidden block shadow-[0_12px_30px_rgba(31,30,23,0.1)]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/55 via-transparent to-bg-dark/75" />

              <div className="absolute top-6 left-6 right-6 z-10">
                <h3 className="text-xl font-bold text-white leading-snug">{item.title}</h3>
                <div className="mt-2 w-12 h-0.5 bg-primary" />
              </div>

              <p className="absolute bottom-4 left-6 right-6 z-10 font-serif-italic text-4xl sm:text-5xl font-bold text-white/95 leading-none">
                {item.scriptLabel}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

