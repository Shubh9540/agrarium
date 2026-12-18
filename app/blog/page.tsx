import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { BlogList } from '@/components/sections/BlogList';

export default function BlogPage() {
  const data = rawData as AgricultureTemplateData;
  const blogData = data.categories.Agriculture.sections.BlogPage.variants.AgricultureBlogPage2;

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={blogData.banner} />
      <BlogList data={blogData} />
    </main>
  );
}
