'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { FaqData } from '@/types/templates.types';

interface FaqProps {
  data?: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id || null);

  if (!data) return null;

  return (
    <section className="w-full bg-white py-8 lg:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border shadow-2xl"
          >
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              className="object-cover object-center"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-5"
          >
            <div>
              <span className="inline-block rounded-full bg-primary/15 border border-primary/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary-deep">
                {data.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-heading">
                {data.titleWhite} <span className="text-primary">{data.titleAccent}</span>
              </h2>
              <p className="mt-2 text-sm text-text">{data.subtitle}</p>
            </div>

            <div className="space-y-3">
              {data.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isOpen
                        ? 'bg-bg-soft border-primary/50'
                        : 'bg-bg-soft border-border hover:border-border-strong'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-heading">
                        {item.question}
                      </span>
                      <FiChevronDown
                        className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-xs sm:text-sm text-text leading-relaxed border-t border-border pt-3">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
