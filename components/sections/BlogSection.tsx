import Image from 'next/image';
import Link from 'next/link';
import { AgricultureBlogData } from '@/types/templates.types';

interface BlogSectionProps {
  data?: AgricultureBlogData;
}

export function BlogSection({ data }: BlogSectionProps) {
  if (!data || data.posts.length === 0) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <p className="font-serif-italic text-3xl sm:text-4xl font-bold text-primary">
              {data.eyebrow}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-heading">
              {data.heading}
            </h2>
          </div>

          <Link
            href={data.ctaHref}
            className="inline-flex items-center justify-center rounded border-2 border-primary bg-transparent hover:bg-primary px-8 py-3 text-sm font-semibold text-heading transition-colors self-start sm:self-auto"
          >
            {data.ctaLabel}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {data.posts.map((post, idx) => (
            <Link
              key={`${post.id}-${idx}`}
              href={post.href}
              className="group bg-white rounded-md overflow-hidden shadow-[0_12px_32px_rgba(31,30,23,0.08)] hover:shadow-[0_18px_40px_rgba(31,30,23,0.12)] transition-shadow flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-5 bg-bg-dark text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-medium text-text-muted">
                    <span>{post.date}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{post.author}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-heading group-hover:text-primary-deep transition-colors leading-snug">
                    {post.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
