'use client';

import { LanguageSwitcher, T, Tr } from './Language';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems, site } from '@/data/site';
import { CopyEmailButton } from './CopyEmail';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const pathname = usePathname();

  // Đánh dấu mục menu theo section đang xem
  useEffect(() => {
    setActive('');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    document
      .querySelectorAll('main section[id], footer[id]')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/#top"
            className="flex items-center gap-3 focus:outline-none"
          >
            <span className="flex flex-col">
              <span className="text-sm font-bold text-ink leading-tight">
                {site.name}
              </span>
              <span className="text-xs font-medium text-muted leading-tight">
                {site.fullName}
              </span>
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1 whitespace-nowrap"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={`nav-item px-3.5 py-2 rounded-lg text-sm font-medium text-muted hover:text-ink hover:bg-sand/60 transition-colors ${
                  active === item.id ? 'active' : ''
                }`}
              >
                <T k={item.label} />
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3 whitespace-nowrap no-print">
            <LanguageSwitcher buttonClass="px-2 py-1" />
            <CopyEmailButton className="px-3.5 py-2 rounded-lg text-xs font-semibold text-ink bg-white border border-line hover:bg-sand/60 transition-colors cursor-pointer">
              <T k="btnCopyEmail" />
            </CopyEmailButton>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-accentBtn hover:bg-accentHover transition-colors cursor-pointer"
            >
              <T k="btnPrintBrief" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2.5 rounded-lg text-ink bg-white border border-line hover:bg-sand/60 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-paper border-b border-line px-5 py-4 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setOpen(false)}
              className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-ink hover:bg-sand"
            >
              <T k={item.label} />
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-line flex items-center justify-between gap-2.5">
            <span className="text-xs font-semibold text-muted">
              <Tr>Language</Tr>
            </span>
            <LanguageSwitcher buttonClass="px-2.5 py-1" />
          </div>
          <div className="pt-2.5 flex gap-2.5">
            <CopyEmailButton className="flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold text-ink bg-white border border-line">
              <T k="btnCopyEmail" />
            </CopyEmailButton>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold text-white bg-accentBtn"
            >
              <T k="btnPrintBrief" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
