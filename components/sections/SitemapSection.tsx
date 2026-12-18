'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FiActivity,
  FiArrowRight,
  FiCompass,
  FiFileText,
  FiTool,
  FiUsers,
} from 'react-icons/fi';
import { SitemapGroup, SitemapPageData } from '@/types/templates.types';

interface SitemapPageContentProps {
  data?: SitemapPageData;
}

function renderGroupIcon(icon?: SitemapGroup['icon']) {
  switch (icon) {
    case 'club':
      return <FiCompass className="w-5 h-5 text-bg-dark" />;
    case 'training':
      return <FiActivity className="w-5 h-5 text-bg-dark" />;
    case 'tools':
      return <FiTool className="w-5 h-5 text-bg-dark" />;
    case 'community':
      return <FiUsers className="w-5 h-5 text-bg-dark" />;
    case 'utility':
      return <FiFileText className="w-5 h-5 text-bg-dark" />;
    default:
      return <FiCompass className="w-5 h-5 text-bg-dark" />;
  }
}

export function SitemapSection({ data }: SitemapPageContentProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-10 lg:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {data.groups.map((grp, idx) => (
            <motion.div
              key={`${grp.id}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col bg-bg-soft border border-border rounded-md p-6"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                  {renderGroupIcon(grp.icon)}
                </span>
                <h2 className="text-xl font-bold text-heading tracking-tight">{grp.title}</h2>
              </div>

              <span className="mt-3 block w-12 h-0.5 rounded-full bg-primary" aria-hidden="true" />

              <p className="mt-3 text-xs sm:text-sm text-text leading-relaxed mb-4">
                {grp.description}
              </p>

              <ul className="divide-y divide-border border-t border-border">
                {grp.links.map((lnk, lIdx) => (
                  <li key={`${lnk.id}-${lIdx}`}>
                    <Link
                      href={lnk.href}
                      className="group flex items-center justify-between py-3 text-sm font-semibold text-heading hover:text-primary-deep transition-all"
                    >
                      <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                        {lnk.label}
                      </span>
                      <FiArrowRight className="w-4 h-4 text-primary-dark opacity-75 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
