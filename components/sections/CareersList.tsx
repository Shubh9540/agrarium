'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';

interface CareersPageContentProps {
  data?: InfoSectionPageData;
}

export function CareersList({ data }: CareersPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-heading">{data.introTitle}</h2>
            <p className="mt-2 text-sm text-text max-w-2xl">{data.introSubtitle}</p>
          </div>

          <Link
            href="/apply-now"
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-heading px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(81,163,25,0.3)] transition-all self-start sm:self-auto"
          >
            <span>{data.ctaLabel}</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-bg-soft border border-border hover:border-primary/60 shadow-xl overflow-hidden transition-colors flex flex-col justify-between"
            >
              <div>
                {item.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full px-3 py-1 bg-primary/15 border border-primary/35 text-primary-deep text-xs font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <span className="text-xs text-text">{item.meta}</span>
                  </div>
                  <h3 className="text-xl font-bold text-heading">{item.title}</h3>
                  <p className="text-sm text-text leading-relaxed">{item.description}</p>
                  <ul className="space-y-2 pt-2">
                    {item.points.map((pt, i) => (
                      <li key={`${i}-${pt}`} className="flex items-start gap-2 text-xs sm:text-sm text-text">
                        <FiCheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/apply-now?role=${encodeURIComponent(item.title)}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-heading px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <span>{data.ctaLabel}</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
