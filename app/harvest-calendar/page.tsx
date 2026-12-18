import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { FarmGrid } from '@/components/sections/FarmGrid';

export default function TimetablePage() {
  const data = rawData as AgricultureTemplateData;
  const pageData = data.categories.Agriculture.sections.TimetablePage.variants.AgricultureTimetablePage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <FarmGrid data={pageData} />
    </main>
  );
}

