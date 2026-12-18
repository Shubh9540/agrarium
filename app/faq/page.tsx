import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Faq } from '@/components/sections/Faq';

export default function FaqPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.FaqPage.variants.AgricultureFaqPage2} />
      <Faq data={sections.Faq.variants.AgricultureFaq2} />
    </main>
  );
}
