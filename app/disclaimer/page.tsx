import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { LegalSection } from '@/components/sections/LegalSection';

export default function DisclaimerPage() {
  const data = rawData as AgricultureTemplateData;
  const legalData = data.categories.Agriculture.sections.DisclaimerPage.variants.AgricultureDisclaimerPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={legalData.banner} />
      <LegalSection data={legalData} />
    </main>
  );
}

