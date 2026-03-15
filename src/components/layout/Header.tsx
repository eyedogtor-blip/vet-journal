"use client";

import Link from "next/link";
import { useState } from "react";

function JournalMark() {
  return (
    <div className="w-[38px] h-[38px] bg-navy rounded-[4px] flex items-center justify-center self-center relative overflow-hidden">
      {/* Circle */}
      <div className="absolute w-5 h-5 border-2 border-gold rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      {/* Vertical line */}
      <div className="absolute w-px h-full bg-gold left-1/2 top-0 opacity-50" />
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-[12px] border-b border-border sticky top-0 z-[100]">
      <div className="container mx-auto px-8 flex items-center justify-between py-4">
        {/* Masthead */}
        <Link href="/" className="flex items-baseline gap-4 no-underline">
          <JournalMark />
          <div>
            <div className="font-serif text-[1.75rem] font-semibold text-navy leading-none tracking-[-0.01em]">
              [ Journal Name ]
            </div>
          </div>
          <div className="font-mono text-[0.7rem] text-text-tertiary tracking-[0.05em] border-l border-border pl-4 max-md:hidden">
            VOL. 1 · 2026
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center">
          <Link
            href="/articles"
            className="text-[0.85rem] font-medium text-text-secondary no-underline px-4 py-2 rounded-[6px] hover:text-navy hover:bg-cream transition-all tracking-[0.01em]"
          >
            Articles
          </Link>
          <Link
            href="/about"
            className="text-[0.85rem] font-medium text-text-secondary no-underline px-4 py-2 rounded-[6px] hover:text-navy hover:bg-cream transition-all tracking-[0.01em]"
          >
            About
          </Link>
          <Link
            href="/editorial-board"
            className="text-[0.85rem] font-medium text-text-secondary no-underline px-4 py-2 rounded-[6px] hover:text-navy hover:bg-cream transition-all tracking-[0.01em]"
          >
            Editorial Board
          </Link>
          <Link
            href="/for-authors"
            className="text-[0.85rem] font-medium text-text-secondary no-underline px-4 py-2 rounded-[6px] hover:text-navy hover:bg-cream transition-all tracking-[0.01em]"
          >
            For Authors
          </Link>
          <Link
            href="/ai-transparency"
            className="text-[0.85rem] font-medium text-text-secondary no-underline px-4 py-2 rounded-[6px] hover:text-navy hover:bg-cream transition-all tracking-[0.01em]"
          >
            AI Transparency
          </Link>
          <Link
            href="/for-authors"
            className="ml-2 bg-navy text-white text-[0.85rem] font-semibold no-underline px-4 py-2 rounded-[6px] hover:bg-navy-light transition-all tracking-[0.02em]"
          >
            Submit Manuscript
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {mobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white px-8 py-4 space-y-2">
          <Link
            href="/articles"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            Articles
          </Link>
          <Link
            href="/about"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/editorial-board"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            Editorial Board
          </Link>
          <Link
            href="/for-authors"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            For Authors
          </Link>
          <Link
            href="/for-reviewers"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            For Reviewers
          </Link>
          <Link
            href="/ai-transparency"
            className="block text-[0.9rem] font-medium text-text-secondary no-underline py-2 hover:text-navy"
            onClick={() => setMobileMenuOpen(false)}
          >
            AI Transparency
          </Link>
          <Link
            href="/for-authors"
            className="block bg-navy text-white text-[0.9rem] font-semibold no-underline py-3 px-4 rounded-[6px] text-center mt-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            Submit Manuscript
          </Link>
        </div>
      )}
    </header>
  );
}
