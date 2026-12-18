import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { CareersList } from '@/components/sections/CareersList';

export default function CareersPage() {
  const data = rawData as AgricultureTemplateData;
  const pageData = data.categories.Agriculture.sections.CareersPage.variants.AgricultureCareersPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <CareersList data={pageData} />
    </main>
  );
}
