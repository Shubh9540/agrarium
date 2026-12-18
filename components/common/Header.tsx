'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data?: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!data) return null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(31,30,23,0.08)] border-b border-border'
            : 'bg-white border-b border-border-warm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-6">
          <Link href="/" className="shrink-0 flex items-center group" aria-label={data.logoAlt}>
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={320}
              height={80}
              priority
              unoptimized
              className="h-16 lg:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <nav aria-label={data.logoAlt} className="hidden lg:flex items-center gap-7">
            {data.navLinks.map((link) => {
              const hasChildren = Boolean(link.children && link.children.length > 0);
              const isChildActive = link.children?.some((c) => pathname.startsWith(c.href));
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href) || Boolean(isChildActive);
              const isOpen = openDropdown === link.id;

              if (!hasChildren) {
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`relative py-2 text-base font-semibold transition-colors whitespace-nowrap ${
                      isActive ? 'text-heading' : 'text-ink-muted hover:text-heading'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : link.id)}
                    aria-expanded={isOpen}
                    className={`relative inline-flex items-center gap-1 py-2 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive ? 'text-heading' : 'text-ink-muted hover:text-heading'
                    }`}
                  >
                    <span>{link.label}</span>
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-2.5 w-56 z-50"
                      >
                        <ul className="rounded-md bg-white border border-border shadow-[0_14px_35px_rgba(31,30,23,0.12)] p-2 space-y-0.5">
                          {link.children?.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <li key={sub.id}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`block rounded px-3.5 py-2 text-sm font-medium transition-colors ${
                                    subActive
                                      ? 'bg-primary text-heading font-semibold'
                                      : 'text-heading hover:bg-bg-soft'
                                  }`}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={data.ctaHref}
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded border-2 border-primary bg-primary hover:bg-primary-hover hover:border-primary-hover px-6 py-2.5 text-sm font-semibold text-heading transition-all"
            >
              <span>{data.ctaLabel}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={data.logoAlt}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border text-heading hover:bg-bg-soft transition-colors cursor-pointer"
            >
              <FiMenu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[60] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-bg-dark/70 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              aria-label={data.logoAlt}
              className="relative z-10 w-full max-w-xs h-full bg-white border-l border-border p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <Image
                    src={data.logo}
                    alt={data.logoAlt}
                    width={200}
                    height={48}
                    unoptimized
                    className="h-12 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={data.ctaLabel}
                    className="w-9 h-9 rounded bg-bg-soft hover:bg-primary text-heading flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-5 space-y-1.5">
                  {data.navLinks.map((link) => {
                    const hasChildren = Boolean(link.children && link.children.length > 0);
                    const isExpanded = mobileExpanded === link.id;
                    const isActive =
                      link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);

                    if (!hasChildren) {
                      return (
                        <li key={link.id}>
                          <Link
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`block rounded px-4 py-2.5 text-sm font-semibold transition-colors ${
                              isActive
                                ? 'bg-primary text-heading'
                                : 'text-heading hover:bg-bg-soft'
                            }`}
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li key={link.id}>
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(isExpanded ? null : link.id)}
                          aria-expanded={isExpanded}
                          className="w-full flex items-center justify-between rounded px-4 py-2.5 text-sm font-semibold text-heading hover:bg-bg-soft transition-colors cursor-pointer"
                        >
                          <span>{link.label}</span>
                          <FiChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <ul className="mt-1 ml-3 pl-3 border-l border-border space-y-1">
                            {link.children?.map((sub) => (
                              <li key={sub.id}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setMenuOpen(false)}
                                  className={`block rounded px-3 py-2 text-xs font-semibold transition-colors ${
                                    pathname === sub.href
                                      ? 'bg-primary text-heading'
                                      : 'text-text hover:text-heading hover:bg-bg-soft'
                                  }`}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <Link
                href={data.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="mt-6 w-full inline-flex items-center justify-center whitespace-nowrap rounded border-2 border-primary bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-semibold text-heading transition-all"
              >
                <span>{data.ctaLabel}</span>
              </Link>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
