import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { BlogDetail } from '@/components/sections/BlogDetail';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as AgricultureTemplateData;
  const blogData = data.categories.Agriculture.sections.BlogPage.variants.AgricultureBlogPage2;
  const article = blogData.articles.find((a) => a.id === id);

  return (
    <main className="w-full overflow-x-hidden flex flex-col bg-bg-main">
      <Breadcrumb data={blogData.banner} />
      <BlogDetail article={article} pageData={blogData} />
    </main>
  );
}
