import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { TeamDetail } from '@/components/sections/TeamDetail';

export default async function TeamMemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;
  const pageData = sections.TrainersPage.variants.AgricultureTrainersPage2;
  const members = sections.Trainers.variants.AgricultureTrainers2.members;
  const member = members.find((m) => m.id === id);

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={pageData.banner} />
      <TeamDetail member={member} pageData={pageData} />
    </main>
  );
}
