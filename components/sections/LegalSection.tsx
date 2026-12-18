import { LegalPageData } from '@/types/templates.types';
import { MotionCard } from '@/components/ui/MotionReveal';

interface LegalPageContentProps {
  data?: LegalPageData;
}

export function LegalSection({ data }: LegalPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-[960px] mx-auto px-4 lg:px-8 space-y-6">
        <span className="inline-block rounded bg-bg-soft border border-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-heading">
          {data.lastUpdated}
        </span>

        <div className="space-y-4">
          {data.sections.map((sec, idx) => (
            <MotionCard
              key={`${sec.id}-${idx}`}
              delay={idx * 0.05}
              className="rounded-md bg-bg-soft border border-border p-6 sm:p-8"
            >
              <h2 className="text-lg sm:text-xl font-bold text-heading">{sec.heading}</h2>
              <p className="mt-2 text-sm sm:text-base text-text leading-relaxed">
                {sec.body}
              </p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
