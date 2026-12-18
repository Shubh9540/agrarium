import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Certifications } from '@/components/sections/Certifications';

export default function CertificationsPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.CertificationsPage.variants.AgricultureCertificationsPage2.banner} />
      <Certifications data={sections.Certifications.variants.AgricultureCertifications2} />
    </main>
  );
}
