import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { BlogPageData } from '@/types/templates.types';
import { MotionCard } from '@/components/ui/MotionReveal';

interface BlogPageContentProps {
  data?: BlogPageData;
}

export function BlogList({ data }: BlogPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.articles.map((article, idx) => (
          <MotionCard
            key={article.id}
            delay={idx * 0.08}
            className="group rounded-2xl bg-bg-soft border border-border hover:border-primary/60 shadow-xl overflow-hidden transition-colors flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={article.image}
                alt={article.alt}
                fill
                unoptimized
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-deep">
                  <span>{article.category}</span>
                  <span className="text-text">• {article.date}</span>
                </div>
                <h2 className="mt-1.5 text-xl font-bold text-heading leading-snug">{article.title}</h2>
                <p className="mt-2 text-sm text-text leading-relaxed">{article.excerpt}</p>
              </div>

              <Link
                href={`/blog/${article.id}`}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-heading transition-colors"
              >
                <span>{data.readMoreLabel}</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
