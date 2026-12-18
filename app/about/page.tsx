import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { AboutPageIntro } from '@/components/sections/AboutPageIntro';
import { HarvestStatement } from '@/components/sections/HarvestStatement';
import { MissionVision } from '@/components/sections/MissionVision';
import { CoreValues } from '@/components/sections/CoreValues';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';

export default function AboutPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.AboutPage.variants.AgricultureAboutPage2.banner} />
      <AboutPageIntro data={sections.AgricultureAboutPageIntro.variants.AgricultureAboutPageIntro2} />
      <HarvestStatement data={sections.AgricultureHarvestStatement.variants.AgricultureHarvestStatement2} />
      <MissionVision data={sections.MissionVision.variants.AgricultureMissionVision2} />
      <CoreValues data={sections.CoreValues.variants.AgricultureCoreValues2} />
      <WhyChooseUs data={sections.WhyChooseUs.variants.AgricultureWhyChooseUs2} />
    </main>
  );
}
