import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { PartnersStrip } from '@/components/sections/PartnersStrip';
import { AboutUs } from '@/components/sections/AboutUs';
import { CategoryCards } from '@/components/sections/CategoryCards';
import { BenefitsDark } from '@/components/sections/BenefitsDark';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { CropHighlights } from '@/components/sections/CropHighlights';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { BlogSection } from '@/components/sections/BlogSection';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;
  const order = data.pages.home.components;

  const sectionMap: Partial<Record<string, ReactNode>> = {
    AgricultureHero: <Hero data={sections.AgricultureHero.variants.AgricultureHero2} />,
    AgricultureAboutUs: (
      <AboutUs data={sections.AgricultureAboutUs.variants.AgricultureAboutUs2} />
    ),
    AgricultureCategories: (
      <CategoryCards data={sections.AgricultureCategories.variants.AgricultureCategories2} />
    ),
    AgricultureBenefitsDark: (
      <BenefitsDark data={sections.AgricultureBenefitsDark.variants.AgricultureBenefitsDark2} />
    ),
    AgricultureExperience: (
      <ExperienceSection data={sections.AgricultureExperience.variants.AgricultureExperience2} />
    ),
    AgricultureProducts: (
      <ProductsSection data={sections.AgricultureProducts.variants.AgricultureProducts2} />
    ),
    AgricultureCropHighlights: (
      <CropHighlights
        data={sections.AgricultureCropHighlights.variants.AgricultureCropHighlights2}
      />
    ),
    AgricultureGallery: (
      <Gallery data={sections.AgricultureGallery.variants.AgricultureGallery2} />
    ),
    AgricultureTestimonials: (
      <Testimonials data={sections.AgricultureTestimonials.variants.AgricultureTestimonials2} />
    ),
    AgricultureBlog: <BlogSection data={sections.AgricultureBlog.variants.AgricultureBlog2} />,
    AgriculturePartnersBottom: (
      <PartnersStrip
        data={sections.AgriculturePartnersBottom.variants.AgriculturePartnersBottom2}
      />
    ),
    AgricultureContact: (
      <Contact data={sections.AgricultureContact.variants.AgricultureContact2} />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-bg-main">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
