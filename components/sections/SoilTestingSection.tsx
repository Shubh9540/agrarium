import Image from 'next/image';
import { AgricultureSoilTestingData } from '@/types/templates.types';

interface SoilTestingSectionProps {
  data?: AgricultureSoilTestingData;
}

export function SoilTestingSection({ data }: SoilTestingSectionProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        {/* Top Intro + Dual Soil Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
              {data.heading}
            </h2>
            <p className="text-base font-semibold text-heading leading-relaxed">
              {data.leadParagraph}
            </p>
            <p className="text-base text-text leading-[1.85]">{data.bodyParagraph}</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full rounded-md overflow-hidden shadow-[0_10px_28px_rgba(31,30,23,0.1)]">
              <Image
                src={data.primaryImage}
                alt={data.primaryImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full rounded-md overflow-hidden shadow-[0_10px_28px_rgba(31,30,23,0.1)] sm:mt-6">
              <Image
                src={data.secondaryImage}
                alt={data.secondaryImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Clean Soil Parameters Table */}
        <div className="rounded-md bg-bg-soft border border-border p-6 sm:p-8 space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-heading">{data.tableTitle}</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-primary text-xs font-bold uppercase tracking-wider text-heading">
                  <th className="py-3 pr-4">{data.colParameter}</th>
                  <th className="py-3 px-4">{data.colRange}</th>
                  <th className="py-3 pl-4">{data.colPurpose}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {data.parameters.map((row, idx) => (
                  <tr key={`${row.id}-${idx}`} className="hover:bg-white/70 transition-colors">
                    <td className="py-3.5 pr-4 font-bold text-heading whitespace-nowrap">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-primary-deep whitespace-nowrap">
                      {row.idealRange}
                    </td>
                    <td className="py-3.5 pl-4 text-text leading-relaxed">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3-Step Sampling Process */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-heading">{data.stepsTitle}</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border pt-6">
            {data.steps.map((step, idx) => (
              <div key={`${step.id}-${idx}`} className="space-y-2">
                <span className="font-serif-italic text-4xl font-bold text-primary leading-none block">
                  {step.stepNumber}
                </span>
                <h4 className="text-lg font-bold text-heading">{step.title}</h4>
                <p className="text-sm text-text leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

