import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { CropsGrid } from '@/components/sections/CropsGrid';

export default function ClassesPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.ClassesPage.variants.AgricultureClassesPage2.banner} />
      <CropsGrid
        servicesData={sections.Classes.variants.AgricultureClasses2}
        pageData={sections.ClassesPage.variants.AgricultureClassesPage2}
      />
    </main>
  );
}
