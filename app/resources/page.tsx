import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { FarmingGuidesSection } from '@/components/sections/FarmingGuidesSection';

export default function ResourcesPage() {
  const data = rawData as AgricultureTemplateData;
  const pageData =
    data.categories.Agriculture.sections.AgricultureGuides.variants.AgricultureGuides2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <FarmingGuidesSection data={pageData} />
    </main>
  );
}
