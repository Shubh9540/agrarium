import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Agrarium — Organic Agriculture, Harvest & Farm Products',
  description:
    'Agrarium is a trusted agricultural estate cultivating fresh organic crops, cereals, orchard fruits, and sustainable farm produce since 1956.',
  icons: {
    icon: '/main logo/agrarium-logo.png',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string, serifFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  const serif = encodeURIComponent(serifFont);
  return `https://fonts.googleapis.com/css2?family=${display}:wght@400;600;700;800&family=${body}:wght@400;500;600;700&family=${serif}:ital,wght@0,400;1,400;1,700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const serifFont = data.common.theme.serifFontFamily || 'Caveat';
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont, serifFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    '--font-serif-site': `'${serifFont}', Georgia, serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative bg-bg-main text-text">
        <Header data={sections.Header.variants.AgricultureHeader2} />
        <div className="pt-20 lg:pt-24">{children}</div>
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
