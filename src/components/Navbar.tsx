import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Academic', href: '#academic' },
  { label: 'Little Things', href: '#little-things' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6D5D5] bg-[#FBF8F6]/92 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#2B2121] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1D32]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#5C4949] transition-colors duration-150 hover:text-[#6E1D32] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1D32]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#6E1D32] px-4 py-2 text-xs font-medium text-[#FBF8F6] transition-colors duration-150 hover:bg-[#551425] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D32]"
          >
            Let&apos;s Connect
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6D5D5] text-[#2B2121] md:hidden hover:bg-[#F4E6E6] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1D32]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile menu drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#E6D5D5] bg-[#FBF8F6] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#2B2121] hover:text-[#6E1D32]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#6E1D32] px-4 py-2.5 text-sm font-medium text-[#FBF8F6]"
            >
              Let&apos;s Connect
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
