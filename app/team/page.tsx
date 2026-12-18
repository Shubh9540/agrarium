import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { FarmTeam } from '@/components/sections/FarmTeam';

export default function TrainersPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.TrainersPage.variants.AgricultureTrainersPage2.banner} />
      <FarmTeam data={sections.Trainers.variants.AgricultureTrainers2} hideCta />
    </main>
  );
}

