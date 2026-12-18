import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ApplyNowForm } from '@/components/sections/ApplyNowForm';

export default async function ApplyNowPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const resolved = await searchParams;
  const data = rawData as AgricultureTemplateData;
  const applyData = data.categories.Agriculture.sections.ApplyNowPage.variants.AgricultureApplyNowPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={applyData.banner} />
      <ApplyNowForm data={applyData} selectedRole={resolved.role} />
    </main>
  );
}
