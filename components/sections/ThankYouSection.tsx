import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { ThankYouPageData } from '@/types/templates.types';
import { MotionReveal } from '@/components/ui/MotionReveal';

interface ThankYouContentProps {
  data?: ThankYouPageData;
}

export function ThankYouSection({ data }: ThankYouContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-12 lg:py-16 px-4">
      <MotionReveal className="max-w-2xl mx-auto rounded-3xl bg-bg-soft border border-border p-8 sm:p-10 space-y-6 shadow-2xl">
        <span className="inline-block rounded-full px-3.5 py-1 bg-primary/15 border border-primary/35 text-primary-deep text-xs font-bold uppercase tracking-wider">
          {data.badge}
        </span>
        <h1 className="text-3xl font-extrabold text-heading">{data.title}</h1>
        <p className="text-sm sm:text-base text-text leading-relaxed">{data.description}</p>

        <div className="rounded-2xl bg-white border border-border p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-heading">
            {data.nextStepsTitle}
          </h2>
          <ul className="space-y-2">
            {data.nextSteps.map((step, i) => (
              <li key={`${i}-${step}`} className="flex items-start gap-2 text-sm text-text">
                <FiCheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={data.homeCtaHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-heading px-7 py-3 text-xs font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(81,163,25,0.3)] transition-all"
          >
            <span>{data.homeCtaLabel}</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={data.programsCtaHref}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong hover:border-primary text-heading px-7 py-3 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <span>{data.programsCtaLabel}</span>
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
