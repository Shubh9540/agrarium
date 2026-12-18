import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Gallery } from '@/components/sections/Gallery';

export default function GalleryPage() {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={sections.GalleryPage.variants.AgricultureGalleryPage2} />
      <Gallery
        data={sections.AgricultureGallery.variants.AgricultureGallery2}
        isFullPage
      />
    </main>
  );
}
