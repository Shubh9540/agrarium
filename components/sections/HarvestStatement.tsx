import { AgricultureHarvestStatementData } from '@/types/templates.types';

interface HarvestStatementProps {
  data?: AgricultureHarvestStatementData;
}

export function HarvestStatement({ data }: HarvestStatementProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6">
          <span className="lg:absolute lg:left-4 text-xs font-semibold tracking-[0.18em] text-heading uppercase lg:-rotate-90 lg:origin-center whitespace-nowrap">
            {data.sideLabel}
          </span>

          <h2
            style={{ backgroundImage: `url(${data.image})` }}
            className="text-center font-serif-italic text-5xl sm:text-7xl lg:text-[86px] font-bold leading-[1.08] bg-cover bg-center bg-clip-text text-transparent max-w-4xl mx-auto px-2"
          >
            <span className="block">{data.headlineLine1}</span>
            <span className="block">{data.headlineLine2}</span>
          </h2>
        </div>
      </div>
    </section>
  );
}

