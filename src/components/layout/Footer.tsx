import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-navy pt-14 pb-8 text-white/40">
      <div className="container mx-auto px-8">
        {/* Footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-serif text-white text-[1.4rem] font-semibold mb-3">
              [ Journal Name ]
            </div>
            <p className="text-[0.82rem] leading-[1.7] max-w-[300px] text-white/35">
              An independent, open-access, AI-first peer-reviewed journal
              advancing veterinary science through operational excellence and
              unwavering scientific rigor.
            </p>
          </div>

          {/* For Authors */}
          <div>
            <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-white/60 mb-4">
              For Authors
            </div>
            <ul className="list-none space-y-2">
              <li>
                <Link
                  href="/for-authors"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Submission Guidelines
                </Link>
              </li>
              <li>
                <Link
                  href="/for-authors"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Article Types & Scope
                </Link>
              </li>
              <li>
                <Link
                  href="/for-authors"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Ethics Requirements
                </Link>
              </li>
              <li>
                <Link
                  href="/for-authors"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Fee Schedule
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Author Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* For Reviewers */}
          <div>
            <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-white/60 mb-4">
              For Reviewers
            </div>
            <ul className="list-none space-y-2">
              <li>
                <Link
                  href="/for-reviewers"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Reviewer Guidelines
                </Link>
              </li>
              <li>
                <Link
                  href="/for-reviewers"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Register as Reviewer
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-transparency"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  AI Review Process
                </Link>
              </li>
              <li>
                <Link
                  href="/for-reviewers"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Recognition Program
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-white/60 mb-4">
              About
            </div>
            <ul className="list-none space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Mission & Scope
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-board"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Editorial Board
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-transparency"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  AI Transparency
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Editorial Policies
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[0.82rem] text-white/40 no-underline hover:text-gold-light transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[0.72rem] text-white/25">
            &copy; 2026 [ Journal Name ]. All rights reserved. Published
            independently.
          </p>
          <div className="flex gap-4 items-center flex-wrap justify-center">
            <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-[0.3rem] px-[0.7rem] border border-white/[0.08] rounded-[3px] text-white/30">
              DOI: Crossref
            </span>
            <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-[0.3rem] px-[0.7rem] border border-white/[0.08] rounded-[3px] text-white/30">
              ORCID Integrated
            </span>
            <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-[0.3rem] px-[0.7rem] border border-white/[0.08] rounded-[3px] text-white/30">
              JATS XML
            </span>
            <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-[0.3rem] px-[0.7rem] border border-white/[0.08] rounded-[3px] text-white/30">
              CC BY 4.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
