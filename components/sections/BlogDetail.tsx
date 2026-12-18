import Image from 'next/image';
import Link from 'next/link';
import { FiCheckCircle } from 'react-icons/fi';
import { BlogArticle, BlogPageData } from '@/types/templates.types';

interface BlogDetailProps {
  article?: BlogArticle;
  pageData?: BlogPageData;
}

export function BlogDetail({ article, pageData }: BlogDetailProps) {
  if (!article || !pageData) {
    return (
      <section className="w-full bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-heading">
            {pageData?.notFoundTitle}
          </h2>
          <p className="text-sm text-text">{pageData?.notFoundSubtitle}</p>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-primary hover:bg-primary-hover px-6 py-2.5 text-sm font-semibold text-heading transition-colors"
          >
            {pageData?.backLabel}
          </Link>
        </div>
      </section>
    );
  }

  const related = pageData.articles.filter((a) => a.id !== article.id);

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-text">
            <span className="rounded bg-bg-dark text-primary px-3 py-1 uppercase tracking-wider font-bold">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span>&bull;</span>
            <span>{article.readTime}</span>
            <span>&bull;</span>
            <span>{article.author}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-heading leading-tight">
            {article.title}
          </h2>

          <p className="text-base sm:text-lg text-text leading-relaxed">{article.excerpt}</p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-md overflow-hidden shadow-[0_14px_36px_rgba(31,30,23,0.1)]">
          <Image
            src={article.image}
            alt={article.alt}
            fill
            priority
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="space-y-5 text-base sm:text-base leading-[1.85] text-heading">
          {article.paragraphs.map((para, idx) => (
            <p key={`${article.id}-p-${idx}`}>{para}</p>
          ))}
        </div>

        {article.takeaways.length > 0 && (
          <div className="rounded-md bg-bg-soft border border-border p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-bold text-heading">{pageData.takeawaysTitle}</h3>
            <ul className="space-y-2.5">
              {article.takeaways.map((item, idx) => (
                <li
                  key={`${article.id}-tk-${idx}`}
                  className="flex items-start gap-2.5 text-sm text-heading"
                >
                  <FiCheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {related.length > 0 && (
          <div className="pt-6 border-t border-border space-y-5">
            <h3 className="text-xl font-bold text-heading">{pageData.moreArticlesTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((post, idx) => (
                <Link
                  key={`${post.id}-${idx}`}
                  href={`/blog/${post.id}`}
                  className="group rounded-md bg-bg-soft border border-border hover:border-primary overflow-hidden transition-colors flex flex-col"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 bg-white flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-deep">
                      {post.category} &bull; {post.date}
                    </span>
                    <h4 className="text-base font-bold text-heading group-hover:text-primary-deep transition-colors">
                      {post.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

