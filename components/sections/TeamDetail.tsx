import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiAward, FiLayers } from 'react-icons/fi';
import { FacultyPageData, TeamMember } from '@/types/templates.types';

interface TeamDetailProps {
  member?: TeamMember;
  pageData?: FacultyPageData;
}

export function TeamDetail({ member, pageData }: TeamDetailProps) {
  if (!member || !pageData) {
    return (
      <section className="w-full bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-heading">
            {pageData?.notFoundTitle}
          </h2>
          <p className="text-sm text-text">{pageData?.notFoundSubtitle}</p>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded border-2 border-primary bg-primary hover:bg-primary-hover px-6 py-2.5 text-sm font-semibold text-heading transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{pageData?.backLabel}</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full rounded-md overflow-hidden shadow-[0_14px_36px_rgba(31,30,23,0.1)]">
              <Image
                src={member.image}
                alt={member.alt}
                fill
                unoptimized
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-serif-italic text-3xl font-bold text-primary">{member.role}</p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-heading">
                {member.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-text">{member.qualification}</p>
            </div>

            <p className="text-base leading-[1.85] text-text">{member.bio}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-md bg-bg-soft border border-border p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-deep">
                  <FiLayers className="w-3.5 h-3.5" />
                  {pageData.departmentLabel}
                </span>
                <p className="text-sm font-bold text-heading">{member.department}</p>
              </div>

              <div className="rounded-md bg-bg-soft border border-border p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-deep">
                  <FiAward className="w-3.5 h-3.5" />
                  {pageData.experienceLabel}
                </span>
                <p className="text-sm font-bold text-heading">{member.experience}</p>
              </div>
            </div>

            {member.subjects.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-base font-bold text-heading">{pageData.subjectsTitle}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {member.subjects.map((sub, idx) => (
                    <span
                      key={`${member.id}-sub-${idx}`}
                      className="rounded bg-bg-dark text-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

