import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { ContactPageData, FooterData } from '@/types/templates.types';
import { MotionReveal } from '@/components/ui/MotionReveal';

interface ContactPageContentProps {
  data?: ContactPageData;
  footerData?: FooterData;
}

export function ContactInfo({ data, footerData }: ContactPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-soft border-b border-border py-8 lg:py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <MotionReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-border">
          {footerData && (
            <div className="flex items-start gap-3.5 lg:pr-4">
              <span className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <FiMapPin className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-heading">
                  {footerData.addressTitle}
                </h2>
                <p className="mt-1 text-sm text-text">{footerData.address}</p>
              </div>
            </div>
          )}

          {footerData && (
            <div className="flex items-start gap-3.5 lg:pl-6 lg:pr-4">
              <span className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <FiPhone className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-heading">
                  {footerData.phoneTitle}
                </h2>
                <a
                  href={footerData.phoneHref}
                  className="mt-1 block text-sm font-semibold text-text hover:text-primary-deep transition-colors"
                >
                  {footerData.phone}
                </a>
              </div>
            </div>
          )}

          {footerData && (
            <div className="flex items-start gap-3.5 lg:pl-6 lg:pr-4">
              <span className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <FiMail className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-heading">
                  {footerData.emailTitle}
                </h2>
                <a
                  href={footerData.emailHref}
                  className="mt-1 block text-sm font-semibold text-text hover:text-primary-deep transition-colors"
                >
                  {footerData.email}
                </a>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3.5 lg:pl-6">
            <span className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
              <FiClock className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-heading">
                {data.officeHoursTitle}
              </h2>
              <p className="mt-1 text-sm text-text leading-relaxed">{data.officeHours}</p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
