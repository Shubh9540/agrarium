import { CoreValuesData } from '@/types/templates.types';
import { MotionCard, MotionReveal } from '@/components/ui/MotionReveal';

interface CoreValuesProps {
  data?: CoreValuesData;
}

export function CoreValues({ data }: CoreValuesProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <MotionReveal className="mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-heading">
            {data.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-text">{data.subtitle}</p>
        </MotionReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.values.map((val, idx) => (
            <MotionCard
              key={`${val.id}-${idx}`}
              delay={idx * 0.06}
              className="rounded-md bg-bg-soft border border-border hover:border-primary p-6 transition-colors"
            >
              <span className="inline-block rounded bg-bg-dark px-3 py-1 text-xs font-bold text-primary tracking-widest">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-bold text-heading">{val.title}</h3>
              <p className="mt-2 text-sm text-text leading-relaxed">{val.description}</p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
