import { FiCheckCircle } from 'react-icons/fi';
import { MissionVisionData } from '@/types/templates.types';
import { MotionCard } from '@/components/ui/MotionReveal';

interface MissionVisionProps {
  data?: MissionVisionData;
}

export function MissionVision({ data }: MissionVisionProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-soft border-y border-border py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.items.map((item, idx) => (
          <MotionCard
            key={`${item.id}-${idx}`}
            delay={idx * 0.08}
            className="rounded-md bg-white border border-border p-6 sm:p-8 space-y-4 shadow-[0_8px_24px_rgba(31,30,23,0.06)]"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-heading border-b-2 border-primary inline-block pb-1.5">
              {item.title}
            </h2>
            <p className="text-sm sm:text-base text-text leading-relaxed">
              {item.description}
            </p>
            <ul className="space-y-2.5 pt-2">
              {item.points.map((pt, i) => (
                <li
                  key={`${i}-${pt.slice(0, 12)}`}
                  className="flex items-start gap-2.5 text-sm text-heading"
                >
                  <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
