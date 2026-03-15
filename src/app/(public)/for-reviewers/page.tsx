import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Reviewers",
  description:
    "Why review for [ Journal Name ]? Learn about our AI-assisted review process, reviewer guidelines, and recognition program.",
};

export default function ForReviewersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container mx-auto px-8 relative z-[1]">
          <div className="max-w-3xl">
            <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-gold-light mb-3">
              For Reviewers
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Review With Us
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              Join a community of veterinary experts shaping the future of
              scholarly publishing — supported by AI tools that make your
              reviews more focused, not more work.
            </p>
          </div>
        </div>
      </section>

      {/* Why Review */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Why Review"
              title="A Better Review Experience"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "AI-Assisted Scaffolding",
                  description:
                    "Receive AI-generated review scaffolds with targeted questions specific to each manuscript. No more staring at a blank form — the AI highlights areas that warrant attention.",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-teal fill-none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  ),
                },
                {
                  title: "Structured Process",
                  description:
                    "Our review form is organized by evaluation category: originality, methodology, results interpretation, clinical significance, writing quality, and ethics.",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-teal fill-none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                    </svg>
                  ),
                },
                {
                  title: "Inline Annotation",
                  description:
                    "Highlight text and add margin comments directly on the manuscript, making it easy to provide specific, actionable feedback to authors.",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-teal fill-none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  ),
                },
                {
                  title: "Faster Turnaround",
                  description:
                    "With AI handling preliminary checks, you can focus your expertise where it matters most. Average review completion is significantly faster than traditional journals.",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-teal fill-none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-cream rounded-lg border border-border-light"
                >
                  <div className="w-10 h-10 rounded-lg bg-[rgba(42,125,140,0.12)] flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-[1.05rem] font-semibold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[0.82rem] text-text-secondary leading-[1.6]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Review Process */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="AI-Assisted Review"
              title="How AI Supports Your Review"
            />
            <div className="bg-white p-8 rounded-lg border border-border-light space-y-6">
              <div className="flex gap-4 p-4 bg-[rgba(42,125,140,0.06)] rounded-lg border border-[rgba(42,125,140,0.12)]">
                <div className="text-[0.65rem] font-bold tracking-[0.08em] uppercase text-teal bg-[rgba(42,125,140,0.12)] py-1 px-2 rounded h-fit flex-shrink-0">
                  AI Does
                </div>
                <div className="text-[0.85rem] text-text-secondary leading-[1.6]">
                  <ul className="space-y-2 list-disc pl-4">
                    <li>
                      Generates targeted review questions specific to the
                      manuscript&apos;s methods, species, and study design
                    </li>
                    <li>
                      Highlights statistical methodology choices that may
                      warrant closer scrutiny
                    </li>
                    <li>
                      Identifies claims that may need stronger supporting
                      evidence
                    </li>
                    <li>
                      Flags areas of potential concern (sample size, study
                      design limitations)
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-[rgba(196,154,42,0.06)] rounded-lg border border-[rgba(196,154,42,0.12)]">
                <div className="text-[0.65rem] font-bold tracking-[0.08em] uppercase text-gold bg-[rgba(196,154,42,0.15)] py-1 px-2 rounded h-fit flex-shrink-0">
                  You Do
                </div>
                <div className="text-[0.85rem] text-text-secondary leading-[1.6]">
                  <ul className="space-y-2 list-disc pl-4">
                    <li>
                      Write all assessments and evaluations — AI never
                      pre-fills your review
                    </li>
                    <li>
                      Apply your clinical and scientific expertise to evaluate
                      the work
                    </li>
                    <li>
                      Make your recommendation (accept, minor/major revisions,
                      reject)
                    </li>
                    <li>
                      Provide constructive feedback that helps authors improve
                      their work
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Guidelines"
              title="Reviewer Expectations"
            />
            <div className="space-y-6 text-[0.9rem] text-text-secondary leading-[1.8]">
              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Timeline
                </h3>
                <p>
                  We ask reviewers to complete their reviews within 14 days of
                  accepting the invitation. If you need additional time, please
                  let us know — we can typically accommodate reasonable
                  extensions. If you are unable to complete the review, please
                  decline promptly so we can invite an alternative reviewer.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Confidentiality
                </h3>
                <p>
                  All manuscripts under review are confidential. Do not share,
                  discuss, or use information from manuscripts before
                  publication. Do not use AI tools (beyond our built-in
                  scaffolding) to process manuscript content without editor
                  approval.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Conflicts of Interest
                </h3>
                <p>
                  If you have a conflict of interest with the manuscript (e.g.,
                  you have collaborated with the authors, have competing
                  research, or have a financial interest), please decline the
                  review and notify the editor.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Constructive Feedback
                </h3>
                <p>
                  Reviews should be thorough, specific, and constructive.
                  Identify strengths as well as weaknesses. Provide actionable
                  suggestions for improvement. Maintain a professional and
                  respectful tone, remembering that a real person will read your
                  comments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Recognition"
              title="Reviewer Recognition Program"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg border border-border-light text-center">
                <div className="w-12 h-12 rounded-full bg-[rgba(196,154,42,0.15)] flex items-center justify-center mx-auto mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-gold fill-none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <h4 className="font-serif text-[1rem] font-semibold text-navy mb-2">
                  Annual Recognition
                </h4>
                <p className="text-[0.82rem] text-text-secondary leading-[1.6]">
                  Top reviewers are publicly acknowledged in our annual
                  recognition issue.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border-light text-center">
                <div className="w-12 h-12 rounded-full bg-[rgba(42,125,140,0.12)] flex items-center justify-center mx-auto mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-teal fill-none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <h4 className="font-serif text-[1rem] font-semibold text-navy mb-2">
                  Verified Record
                </h4>
                <p className="text-[0.82rem] text-text-secondary leading-[1.6]">
                  All reviews are logged and can be verified for academic
                  promotion portfolios.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border-light text-center">
                <div className="w-12 h-12 rounded-full bg-[rgba(42,125,140,0.12)] flex items-center justify-center mx-auto mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-teal fill-none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4 className="font-serif text-[1rem] font-semibold text-navy mb-2">
                  Editorial Track
                </h4>
                <p className="text-[0.82rem] text-text-secondary leading-[1.6]">
                  Outstanding reviewers may be invited to join the editorial
                  board as section editors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy text-center">
        <div className="container mx-auto px-8">
          <h2 className="font-serif text-[1.8rem] text-white font-medium mb-4">
            Ready to Join Our Reviewer Pool?
          </h2>
          <p className="text-white/50 text-[0.95rem] mb-8 max-w-md mx-auto">
            Create an account and register your expertise areas. We will match
            you with manuscripts in your specialty.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-teal text-white py-3 px-8 rounded-[6px] text-[0.9rem] font-semibold no-underline hover:bg-teal-light transition-all"
          >
            Register as Reviewer
          </Link>
        </div>
      </section>
    </>
  );
}
