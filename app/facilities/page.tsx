import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { FarmGrid } from '@/components/sections/FarmGrid';

export default function FacilitiesPage() {
  const data = rawData as AgricultureTemplateData;
  const pageData =
    data.categories.Agriculture.sections.FacilitiesPage.variants.AgricultureFacilitiesPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <FarmGrid data={pageData} hideCta />
    </main>
  );
}

