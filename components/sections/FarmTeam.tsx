import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { TeamData } from '@/types/templates.types';
import { MotionCard, MotionReveal } from '@/components/ui/MotionReveal';

interface FarmTeamProps {
  data?: TeamData;
  hideCta?: boolean;
}

export function FarmTeam({ data, hideCta = false }: FarmTeamProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-soft border-y border-border py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
              {data.titleWhite} {data.titleAccent}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text max-w-xl">{data.subtitle}</p>
          </div>

          {!hideCta && data.ctaLabel && data.ctaHref && (
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 rounded border-2 border-primary bg-transparent hover:bg-primary text-heading px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all self-start sm:self-auto"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </MotionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.members.map((member, idx) => (
            <MotionCard
              key={`${member.id}-${idx}`}
              delay={idx * 0.08}
              className="group rounded-md bg-white border border-border hover:border-primary shadow-[0_8px_24px_rgba(31,30,23,0.06)] overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  unoptimized
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-deep">
                    {member.role}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-heading">{member.name}</h3>
                  <p className="mt-1 text-xs text-text">{member.qualification}</p>
                </div>

                <Link
                  href={`/team/${member.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-heading hover:text-primary-deep transition-colors"
                >
                  <span>{data.profileCtaLabel}</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
