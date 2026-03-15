import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Authors — Submission Guidelines",
  description:
    "Author guidelines for submitting manuscripts to [ Journal Name ]. Includes formatting requirements, article types, ethics policies, and submission checklist.",
};

export default function ForAuthorsPage() {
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
              For Authors
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Submission Guidelines
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              Everything you need to know to prepare and submit your manuscript.
              Our AI-assisted submission process takes less than 15 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <div className="bg-white border-b border-border py-6">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-serif text-[1.5rem] font-semibold text-teal">
                &lt; 15 min
              </div>
              <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
                Submission Time
              </div>
            </div>
            <div>
              <div className="font-serif text-[1.5rem] font-semibold text-teal">
                &lt; 5 min
              </div>
              <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
                AI Triage Report
              </div>
            </div>
            <div>
              <div className="font-serif text-[1.5rem] font-semibold text-teal">
                14 days
              </div>
              <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
                Avg. First Decision
              </div>
            </div>
            <div>
              <div className="font-serif text-[1.5rem] font-semibold text-teal">
                100%
              </div>
              <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
                Open Access
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Article Types"
              title="What We Accept"
            />
            <div className="space-y-6">
              {[
                {
                  type: "Original Research",
                  description:
                    "Full-length research articles reporting novel findings from prospective or retrospective studies. Must follow IMRAD format (Introduction, Materials and Methods, Results, and Discussion). Maximum 5,000 words excluding references.",
                  wordLimit: "5,000 words",
                },
                {
                  type: "Review Article",
                  description:
                    "Systematic reviews, scoping reviews, and narrative reviews that synthesize existing evidence on a topic of importance to veterinary medicine. Systematic reviews must follow PRISMA guidelines. Maximum 8,000 words.",
                  wordLimit: "8,000 words",
                },
                {
                  type: "Case Report",
                  description:
                    "Reports of unusual clinical presentations, novel diagnostic approaches, or innovative treatments. Must provide clear learning points and clinical relevance. Maximum 3,000 words.",
                  wordLimit: "3,000 words",
                },
                {
                  type: "Technical Note",
                  description:
                    "Concise descriptions of new techniques, equipment, or methodological innovations. Maximum 2,500 words.",
                  wordLimit: "2,500 words",
                },
                {
                  type: "Editorial / Commentary",
                  description:
                    "Invited or submitted opinion pieces on topics of current importance. Typically commissioned by the editorial board. Maximum 2,000 words.",
                  wordLimit: "2,000 words",
                },
              ].map((item) => (
                <div
                  key={item.type}
                  className="p-6 bg-cream rounded-lg border border-border-light"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-[1.15rem] font-semibold text-navy">
                      {item.type}
                    </h3>
                    <span className="text-[0.65rem] font-bold tracking-[0.08em] uppercase text-teal bg-[rgba(42,125,140,0.12)] py-1 px-2 rounded-[3px] flex-shrink-0 ml-4">
                      {item.wordLimit}
                    </span>
                  </div>
                  <p className="text-[0.85rem] text-text-secondary leading-[1.7]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Formatting */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Formatting"
              title="Manuscript Preparation"
            />
            <div className="space-y-8 text-[0.9rem] text-text-secondary leading-[1.8]">
              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  General Requirements
                </h3>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    Manuscripts must be submitted in English (American or British
                    spelling, used consistently throughout).
                  </li>
                  <li>
                    Accepted file formats: .docx, .pdf, or .tex (LaTeX).
                  </li>
                  <li>
                    Double-spaced, 12-point font, with continuous line numbering.
                  </li>
                  <li>
                    Figures and tables should be submitted as separate files with
                    numbered captions.
                  </li>
                  <li>
                    References should follow Vancouver style (numbered
                    sequentially in order of first citation).
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Structured Abstract
                </h3>
                <p className="mb-3">
                  Original research articles must include a structured abstract
                  (maximum 300 words) with the following sections:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Objective",
                    "Animals",
                    "Procedures",
                    "Results",
                    "Conclusions and Clinical Relevance",
                  ].map((section) => (
                    <div
                      key={section}
                      className="flex items-center gap-3 bg-white py-2 px-4 rounded border border-border-light"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      <span className="text-[0.82rem] font-medium text-text-primary">
                        {section}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-3">
                  Author Information
                </h3>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    All authors must be identified by full name, institutional
                    affiliation, and ORCID iD (strongly recommended).
                  </li>
                  <li>
                    Author contributions must be documented using the CRediT
                    (Contributor Roles Taxonomy) system.
                  </li>
                  <li>
                    One author must be designated as the corresponding author
                    with a valid email address.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ethics */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Ethics"
              title="Ethical Requirements"
            />
            <div className="space-y-6">
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-2">
                  IACUC / Ethics Approval
                </h3>
                <p className="text-[0.85rem] text-text-secondary leading-[1.7]">
                  All studies involving animals must have received prior approval
                  from an Institutional Animal Care and Use Committee (IACUC) or
                  equivalent ethics committee. The approval number and
                  institution must be stated in the manuscript.
                </p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-2">
                  Informed Consent
                </h3>
                <p className="text-[0.85rem] text-text-secondary leading-[1.7]">
                  For studies involving client-owned animals, written informed
                  owner consent must be obtained and documented. The consent
                  process should be described in the Materials and Methods
                  section.
                </p>
              </div>
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-[1.15rem] font-semibold text-navy mb-2">
                  AI Use Disclosure
                </h3>
                <p className="text-[0.85rem] text-text-secondary leading-[1.7]">
                  Authors must disclose any use of AI tools (e.g., large
                  language models, AI-assisted writing or analysis tools) in the
                  preparation of their manuscript. This includes the specific
                  tools used, the nature of their contribution, and how the
                  output was validated by human authors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submission Checklist */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Checklist"
              title="Before You Submit"
            />
            <div className="bg-white p-8 rounded-lg border border-border-light">
              <ul className="space-y-4">
                {[
                  "Manuscript formatted according to journal guidelines (double-spaced, line-numbered)",
                  "Structured abstract included (max 300 words for original research)",
                  "All authors listed with institutional affiliations and CRediT roles",
                  "ORCID iD provided for all authors (strongly recommended)",
                  "Figures and tables prepared as separate files with numbered captions",
                  "References formatted in Vancouver style",
                  "Ethics approval number and institution stated",
                  "Informed consent documentation described (if applicable)",
                  "Conflict of interest statement prepared",
                  "Funding sources disclosed",
                  "AI use disclosure prepared (if applicable)",
                  "Data availability statement prepared",
                  "Cover letter addressing the editorial board",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded border-2 border-border flex-shrink-0 mt-0.5" />
                    <span className="text-[0.85rem] text-text-secondary leading-[1.6]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Fees"
              title="Article Processing Charges"
            />
            <div className="p-8 bg-cream rounded-lg border border-border-light">
              <p className="text-[0.95rem] text-text-secondary leading-[1.8] mb-4">
                As an open-access journal, [ Journal Name ] charges an Article
                Processing Charge (APC) upon acceptance to cover publication
                costs. There are no submission or review fees.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-white p-4 rounded border border-border-light text-center">
                  <div className="font-serif text-[1.5rem] font-semibold text-navy">
                    [TBD]
                  </div>
                  <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold mt-1">
                    Standard APC
                  </div>
                </div>
                <div className="bg-white p-4 rounded border border-border-light text-center">
                  <div className="font-serif text-[1.5rem] font-semibold text-navy">
                    Available
                  </div>
                  <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold mt-1">
                    Fee Waivers
                  </div>
                </div>
              </div>
              <p className="text-[0.82rem] text-text-tertiary mt-4 leading-[1.6]">
                Fee waivers are available for authors from low- and
                middle-income countries and for cases of demonstrated financial
                hardship. Waiver requests are evaluated independently of
                editorial decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy text-center">
        <div className="container mx-auto px-8">
          <h2 className="font-serif text-[1.8rem] text-white font-medium mb-4">
            Ready to Submit?
          </h2>
          <p className="text-white/50 text-[0.95rem] mb-8 max-w-md mx-auto">
            Log in or create an account to begin your submission. The guided
            wizard will walk you through every step.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-teal text-white py-3 px-8 rounded-[6px] text-[0.9rem] font-semibold no-underline hover:bg-teal-light transition-all"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            Begin Submission
          </Link>
        </div>
      </section>
    </>
  );
}
