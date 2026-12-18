import Link from 'next/link';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { AgricultureContactData } from '@/types/templates.types';

interface ContactProps {
  data?: AgricultureContactData;
}

export function Contact({ data }: ContactProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-bg-dark text-white py-10 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
                {data.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                {data.heading}
              </h2>
            </div>

            <p className="text-base leading-[1.85] text-white/75 max-w-lg">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <FaMapMarkerAlt className="w-3.5 h-3.5" />
                  {data.addressLabel}
                </span>
                <p className="text-sm text-white/85 leading-relaxed">{data.address}</p>
              </div>

              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <FaPhoneAlt className="w-3.5 h-3.5" />
                  {data.phoneLabel}
                </span>
                <a
                  href={data.phoneHref}
                  className="block text-sm text-white/85 hover:text-primary transition-colors"
                >
                  {data.phone}
                </a>
              </div>

              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <FaEnvelope className="w-3.5 h-3.5" />
                  {data.emailLabel}
                </span>
                <a
                  href={data.emailHref}
                  className="block text-sm text-white/85 hover:text-primary transition-colors"
                >
                  {data.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3.5 text-sm font-semibold text-white hover:text-heading transition-colors"
              >
                {data.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-dark-border bg-heading h-[320px] sm:h-[380px]">
              <iframe
                title={data.mapTitle}
                src={data.mapEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
