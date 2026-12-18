import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { WholesaleSection } from '@/components/sections/WholesaleSection';

export default function WholesalePage() {
  const data = rawData as AgricultureTemplateData;
  const pageData =
    data.categories.Agriculture.sections.AgricultureWholesale.variants.AgricultureWholesale2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <WholesaleSection data={pageData} />
    </main>
  );
}
