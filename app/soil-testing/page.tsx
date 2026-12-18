import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { SoilTestingSection } from '@/components/sections/SoilTestingSection';

export default function SoilTestingPage() {
  const data = rawData as AgricultureTemplateData;
  const pageData =
    data.categories.Agriculture.sections.AgricultureSoilTesting.variants.AgricultureSoilTesting2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <SoilTestingSection data={pageData} />
    </main>
  );
}
