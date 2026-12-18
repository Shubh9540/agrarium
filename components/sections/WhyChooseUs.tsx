import Image from 'next/image';
import { FiCheck, FiClock, FiFileText, FiShield, FiSmartphone } from 'react-icons/fi';
import { WhyChooseFeature, WhyChooseUsData } from '@/types/templates.types';
import { MotionCard, MotionReveal } from '@/components/ui/MotionReveal';

interface WhyChooseUsProps {
  data?: WhyChooseUsData;
}

function renderFeatureIcon(icon: WhyChooseFeature['icon']) {
  switch (icon) {
    case 'contract':
      return <FiFileText className="w-6 h-6 text-bg-dark" />;
    case 'clock':
      return <FiClock className="w-6 h-6 text-bg-dark" />;
    case 'equipment':
      return <FiShield className="w-6 h-6 text-bg-dark" />;
    case 'app':
      return <FiSmartphone className="w-6 h-6 text-bg-dark" />;
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-soft border-y border-border py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <MotionReveal className="lg:col-span-7 space-y-6">
          <div>
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-heading">
              {data.titleWhite}{' '}
              <span className="text-primary-deep">{data.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text">{data.tagline}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.features.map((feat, idx) => (
              <MotionCard
                key={`${feat.id}-${idx}`}
                delay={idx * 0.06}
                className="rounded-md bg-white border border-border p-5 hover:border-primary shadow-[0_8px_20px_rgba(31,30,23,0.05)] transition-colors"
              >
                <div className="w-12 h-12 rounded bg-primary flex items-center justify-center mb-4">
                  {renderFeatureIcon(feat.icon)}
                </div>
                <h3 className="text-base font-bold text-heading">{feat.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text leading-relaxed">
                  {feat.description}
                </p>
              </MotionCard>
            ))}
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {data.bullets.map((b, i) => (
              <li
                key={`${i}-${b.slice(0, 12)}`}
                className="flex items-start gap-2 text-xs sm:text-sm text-heading"
              >
                <span className="w-5 h-5 rounded-full bg-primary text-bg-dark flex items-center justify-center shrink-0 mt-0.5">
                  <FiCheck className="w-3 h-3" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </MotionReveal>

        <MotionReveal delay={0.12} className="lg:col-span-5">
          <div className="relative min-h-[340px] lg:min-h-[460px] rounded-md overflow-hidden shadow-[0_14px_36px_rgba(31,30,23,0.12)]">
            <Image
              src={data.centerImage}
              alt={data.centerImageAlt}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
