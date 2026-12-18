import Image from 'next/image';
import Link from 'next/link';
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data?: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="w-4 h-4" />;
    case 'instagram':
      return <FaInstagram className="w-4 h-4" />;
    case 'youtube':
      return <FaYoutube className="w-4 h-4" />;
    case 'linkedin':
      return <FaLinkedinIn className="w-4 h-4" />;
  }
}

export function Footer({ data }: FooterProps) {
  if (!data) return null;

  const legalHrefs = new Set(['/privacy-policy', '/terms', '/disclaimer', '/sitemap']);
  const menuLinks = data.quickLinks.filter((l) => !legalHrefs.has(l.href));
  const legalLinks = data.quickLinks.filter((l) => legalHrefs.has(l.href));

  return (
    <footer className="w-full bg-bg-dark text-white border-t border-dark-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Logo, Bio & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center" aria-label={data.logoAlt}>
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={320}
                height={80}
                unoptimized
                className="h-16 lg:h-20 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {data.taglineWhite} {data.taglineAccent}
            </p>

            <div className="flex items-center gap-3 pt-1">
              {data.socialLinks.map((social, idx) => (
                <a
                  key={`${social.id}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-primary hover:bg-primary-hover text-bg-dark flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Main Menu */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white pb-2 border-b-2 border-primary inline-block mb-5">
              {data.quickLinksTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {menuLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-primary transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white pb-2 border-b-2 border-primary inline-block mb-5">
              {data.addressTitle}
            </h3>
            <div className="space-y-3.5 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-4 h-4 text-primary shrink-0 mt-1" />
                <p className="leading-relaxed">{data.address}</p>
              </div>
              <a
                href={data.phoneHref}
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <FaPhoneAlt className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{data.phone}</span>
              </a>
              <a
                href={data.emailHref}
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <FaEnvelope className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{data.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-border bg-bg-deeper">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p className="text-center sm:text-left">
            {data.copyright}
            {data.poweredByLabel && data.poweredByUrl && (
              <>
                {` ${data.poweredByPrefix}`}
                <a
                  href={data.poweredByUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  {data.poweredByLabel}
                </a>
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {legalLinks.map((link, idx) => (
              <Link
                key={`${link.id}-${idx}`}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
