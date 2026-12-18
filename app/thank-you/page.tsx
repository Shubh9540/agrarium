import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ThankYouSection } from '@/components/sections/ThankYouSection';

export default function ThankYouPage() {
  const data = rawData as AgricultureTemplateData;
  const thankYouData = data.categories.Agriculture.sections.ThankYouPage.variants.AgricultureThankYouPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={thankYouData.banner} />
      <ThankYouSection data={thankYouData} />
    </main>
  );
}
