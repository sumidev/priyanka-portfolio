import React, { useState } from 'react';
import { Menu, X, FileText, ArrowUpRight, SearchCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({ onOpenCv, onQuickHire }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Case Studies', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Engagement', href: '#services' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/80 backdrop-blur-xl border-b border-[#E4E4E7]/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 group focus:outline-none">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#111113] to-zinc-700 text-white flex items-center justify-center shadow-xs group-hover:from-emerald-600 group-hover:to-emerald-700 transition-all">
            <SearchCheck className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <span className="block font-display font-bold text-sm sm:text-base text-[#111113]">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[11px] text-[#71717A]">
              SEO Analyst · 4+ Yrs
            </span>
          </div>
        </a>

        <nav
          className="hidden md:flex items-center gap-1 bg-white/80 border border-[#E4E4E7] rounded-full px-1.5 py-1 shadow-2xs"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1 rounded-full text-xs font-medium text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCv}
            className="min-btn px-3.5 py-2 text-xs sm:text-sm font-medium text-[#111113] hover:bg-white border border-[#E4E4E7] bg-white/70 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#71717A]" />
            Resume
          </button>
          <button
            type="button"
            onClick={() => onQuickHire('fulltime', '')}
            className="min-btn px-4 py-2 text-xs sm:text-sm font-semibold bg-[#111113] hover:bg-emerald-700 text-white inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl border border-[#E4E4E7] bg-white text-[#111113] cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] bg-white px-5 py-4 space-y-3">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#111113] hover:bg-[#F4F4F5]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#E4E4E7]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="min-btn py-2.5 border border-[#E4E4E7] bg-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#71717A]" />
              Resume
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuickHire('fulltime', '');
              }}
              className="min-btn py-2.5 bg-[#111113] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
