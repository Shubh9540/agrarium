import Image from 'next/image';
import { AgricultureCropHighlightsData } from '@/types/templates.types';

interface CropHighlightsProps {
  data?: AgricultureCropHighlightsData;
}

export function CropHighlights({ data }: CropHighlightsProps) {
  if (!data || data.items.length === 0) return null;

  return (
    <section className="w-full bg-white pt-8 pb-4 lg:pt-10 lg:pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
            {data.eyebrow}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
            {data.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-start gap-5 p-4 rounded-md border border-border-warm/70 hover:border-primary transition-colors bg-white"
            >
              <div className="relative w-24 h-24 shrink-0 rounded overflow-hidden bg-white">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  className="object-contain p-1"
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-lg font-bold text-heading leading-snug">{item.title}</h3>
                <p className="mt-1.5 text-sm text-text leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
