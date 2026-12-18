import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Contact } from '@/components/sections/Contact';
import { ContactInfo } from '@/components/sections/ContactInfo';

export default function ContactPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.ContactPage.variants.AgricultureContactPage2.banner} />
      <ContactInfo
        data={sections.ContactPage.variants.AgricultureContactPage2}
        footerData={data.common.Footer}
      />
      <Contact data={sections.AgricultureContact.variants.AgricultureContact2} />
    </main>
  );
}
