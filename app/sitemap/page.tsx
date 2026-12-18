import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { SitemapSection } from '@/components/sections/SitemapSection';

export default function SitemapPage() {
  const data = rawData as AgricultureTemplateData;
  const sitemapData = data.categories.Agriculture.sections.SitemapPage.variants.AgricultureSitemapPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sitemapData.banner} />
      <SitemapSection data={sitemapData} />
    </main>
  );
}
