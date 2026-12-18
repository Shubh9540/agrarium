import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { NotFoundSection } from '@/components/sections/NotFoundSection';

export default function NotFoundPage() {
  const data = rawData as AgricultureTemplateData;
  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <NotFoundSection data={data.categories.Agriculture.sections.NotFoundPage.variants.AgricultureNotFoundPage2} />
    </main>
  );
}
