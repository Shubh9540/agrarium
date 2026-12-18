import Image from 'next/image';
import { AgriculturePartnersData } from '@/types/templates.types';

interface PartnersStripProps {
  data?: AgriculturePartnersData;
}

export function PartnersStrip({ data }: PartnersStripProps) {
  if (!data || data.items.length === 0) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-12 border-b border-border-warm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {data.heading && (
          <div className="text-center mb-8">
            <p className="font-serif-italic text-2xl sm:text-3xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-heading">
              {data.heading}
            </h2>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-center justify-center py-2 px-2 opacity-75 hover:opacity-100 transition-opacity"
            >
              <Image
                src={item.logo}
                alt={item.logoAlt}
                width={160}
                height={80}
                unoptimized
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
