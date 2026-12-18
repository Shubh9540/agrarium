import Link from 'next/link';
import { NotFoundPageData } from '@/types/templates.types';

interface NotFoundSectionProps {
  data?: NotFoundPageData;
}

export function NotFoundSection({ data }: NotFoundSectionProps) {
  if (!data) return null;

  return (
    <section className="w-full min-h-[60vh] bg-white py-16 lg:py-24 flex items-center justify-center overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 lg:px-8 text-center space-y-6">
        <p className="font-serif-italic text-[140px] sm:text-[180px] lg:text-[220px] font-bold text-primary leading-[0.85]">
          {data.codeLabel}
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-heading">
          {data.title}
        </h1>

        <p className="max-w-md mx-auto text-sm sm:text-base text-text leading-relaxed">
          {data.description}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={data.homeCtaHref}
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-8 py-3 text-sm font-semibold text-heading transition-colors"
          >
            {data.homeCtaLabel}
          </Link>

          <Link
            href={data.secondaryCtaHref}
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3 text-sm font-semibold text-heading transition-colors"
          >
            {data.secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
