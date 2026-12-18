import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { WorkshopsSection } from '@/components/sections/WorkshopsSection';

export default function WorkshopsPage() {
  const data = rawData as AgricultureTemplateData;
  const pageData =
    data.categories.Agriculture.sections.AgricultureWorkshops.variants.AgricultureWorkshops2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <WorkshopsSection data={pageData} />
    </main>
  );
}
