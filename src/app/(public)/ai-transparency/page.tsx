import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "AI Transparency",
  description:
    "How [ Journal Name ] uses artificial intelligence in the editorial process. Full documentation of AI involvement, human oversight, and audit practices.",
};

export default function AITransparencyPage() {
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
              Transparency
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              AI Transparency Statement
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              We believe that trust in science demands full transparency. Here
              is exactly how artificial intelligence is used — and not used — in
              our editorial process.
            </p>
          </div>
        </div>
      </section>

      {/* Core Principle */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <div className="p-8 bg-cream rounded-lg border border-border-light">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-gold-light fill-none"
                    strokeWidth="1.5"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-serif text-[1.3rem] font-semibold text-navy mb-2">
                    Our Core Principle
                  </h2>
                  <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                    AI is an accelerant and quality tool. Every AI action is
                    logged, transparent, and overridable by humans. No manuscript
                    is accepted or rejected by AI alone. The editorial board
                    retains final authority on all publication decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Usage by Stage */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="By Stage"
              title="How AI Is Used at Each Stage"
            />
            <div className="space-y-6">
              {/* Stage 1 */}
              <div className="bg-white rounded-lg border border-border-light overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[0.65rem] text-gold tracking-[0.1em] opacity-70">
                      01
                    </span>
                    <h3 className="font-serif text-[1.2rem] font-semibold text-navy">
                      Submission Intake & Triage
                    </h3>
                    <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-1 px-2 rounded-[3px] bg-[rgba(42,125,140,0.12)] text-teal ml-auto">
                      AI-Assisted
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-2">
                        What AI Does
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Assesses scope alignment with journal focus
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Checks structural completeness (required sections)
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Flags potential statistical methodology concerns
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Runs similarity/overlap analysis
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Suggests specialty classification and keywords
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Assigns preliminary priority score for editor queue
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold mb-2">
                        What Humans Control
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Editor reviews and can override any AI assessment
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Final decision on whether to proceed to review
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Authors see AI triage report for transparency
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="bg-white rounded-lg border border-border-light overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[0.65rem] text-gold tracking-[0.1em] opacity-70">
                      02
                    </span>
                    <h3 className="font-serif text-[1.2rem] font-semibold text-navy">
                      Reviewer Matching
                    </h3>
                    <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-1 px-2 rounded-[3px] bg-[rgba(196,154,42,0.15)] text-gold ml-auto">
                      Editor Decides
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-2">
                        What AI Does
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Analyzes manuscript keywords, methods, and species
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Searches reviewer pool for expertise matches
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Checks for conflicts of interest
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Ranks top suggested reviewers with match rationale
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold mb-2">
                        What Humans Control
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Editor selects final reviewers from suggestions
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Can invite reviewers not suggested by AI
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Reviewer accepts or declines invitation independently
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 3 */}
              <div className="bg-white rounded-lg border border-border-light overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[0.65rem] text-gold tracking-[0.1em] opacity-70">
                      03
                    </span>
                    <h3 className="font-serif text-[1.2rem] font-semibold text-navy">
                      Peer Review Scaffolding
                    </h3>
                    <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-1 px-2 rounded-[3px] bg-[rgba(196,154,42,0.15)] text-gold ml-auto">
                      Reviewer Writes All
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-2">
                        What AI Does
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Generates section-specific review prompts
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Highlights areas warranting closer scrutiny
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Identifies claims needing stronger evidence
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold mb-2">
                        What Humans Control
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Reviewer writes all assessments from scratch
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          AI scaffold is a guide only — never pre-filled
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Reviewer makes independent recommendation
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 4 */}
              <div className="bg-white rounded-lg border border-border-light overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[0.65rem] text-gold tracking-[0.1em] opacity-70">
                      04
                    </span>
                    <h3 className="font-serif text-[1.2rem] font-semibold text-navy">
                      Decision & Publication
                    </h3>
                    <span className="text-[0.6rem] font-bold tracking-[0.1em] uppercase py-1 px-2 rounded-[3px] bg-[rgba(196,154,42,0.15)] text-gold ml-auto">
                      Editor Final Authority
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-2">
                        What AI Does
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Drafts decision letters synthesizing reviewer feedback
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Generates plain-language article summaries
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Creates structured metadata for indexing
                        </li>
                        <li className="flex gap-2">
                          <span className="text-teal mt-1">&#x2022;</span>
                          Suggests related articles from archive
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold mb-2">
                        What Humans Control
                      </h4>
                      <ul className="space-y-1.5 text-[0.82rem] text-text-secondary leading-[1.6]">
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Editor makes final accept/reject/revise decision
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          Editor reviews and edits all decision letters
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gold mt-1">&#x2022;</span>
                          All AI-generated content is labeled as such
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit & Logging */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Accountability"
              title="Audit Trail & Logging"
            />
            <div className="space-y-6 text-[0.9rem] text-text-secondary leading-[1.8]">
              <p>
                Every interaction between our AI systems and manuscript content is
                logged with the following information:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Timestamp of AI action",
                  "AI model version used",
                  "Input data hash (for verification)",
                  "Full AI output (stored securely)",
                  "Human actor who triggered the action",
                  "Whether output was modified by editor",
                  "Override decisions and rationale",
                  "Manuscript and review context",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 py-2 px-4 bg-cream rounded border border-border-light"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                    <span className="text-[0.82rem] text-text-primary font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <p>
                This audit trail is maintained for the lifetime of each
                manuscript and is available to editors and journal
                administrators. We are committed to making aggregate,
                anonymized audit data available for external review upon
                request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Model Info */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Technology"
              title="AI Model Information"
            />
            <div className="bg-white p-8 rounded-lg border border-border-light">
              <div className="space-y-4 text-[0.9rem] text-text-secondary leading-[1.8]">
                <div className="grid grid-cols-[140px_1fr] gap-4 items-start">
                  <span className="text-[0.72rem] font-bold tracking-[0.08em] uppercase text-text-tertiary pt-1">
                    Provider
                  </span>
                  <span>Anthropic</span>
                </div>
                <div className="grid grid-cols-[140px_1fr] gap-4 items-start border-t border-border-light pt-4">
                  <span className="text-[0.72rem] font-bold tracking-[0.08em] uppercase text-text-tertiary pt-1">
                    Model
                  </span>
                  <span>Claude (Sonnet class)</span>
                </div>
                <div className="grid grid-cols-[140px_1fr] gap-4 items-start border-t border-border-light pt-4">
                  <span className="text-[0.72rem] font-bold tracking-[0.08em] uppercase text-text-tertiary pt-1">
                    Data Handling
                  </span>
                  <span>
                    Manuscript content is processed in real-time and is not used
                    for model training. All data transmission is encrypted
                    (TLS 1.3). No manuscript data is retained by the AI
                    provider after processing.
                  </span>
                </div>
                <div className="grid grid-cols-[140px_1fr] gap-4 items-start border-t border-border-light pt-4">
                  <span className="text-[0.72rem] font-bold tracking-[0.08em] uppercase text-text-tertiary pt-1">
                    Limitations
                  </span>
                  <span>
                    AI assessments are probabilistic and may contain errors.
                    They are designed to assist, not replace, expert human
                    judgment. AI outputs are always clearly labeled and subject
                    to human review.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Commitment"
              title="Our Ongoing Commitment"
            />
            <div className="space-y-4 text-[0.9rem] text-text-secondary leading-[1.8]">
              <p>
                We are committed to continuously improving our AI systems and
                maintaining the highest standards of transparency. This
                includes:
              </p>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  Regular review of AI performance metrics and bias monitoring
                </li>
                <li>
                  Updating this transparency statement whenever our AI
                  practices change
                </li>
                <li>
                  Engaging with the broader scholarly publishing community on
                  AI ethics best practices
                </li>
                <li>
                  Publishing annual reports on AI performance, accuracy, and
                  editor override rates
                </li>
                <li>
                  Maintaining an AI Ethics Advisor on our editorial board
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 bg-navy text-center">
        <div className="container mx-auto px-8">
          <h2 className="font-serif text-[1.8rem] text-white font-medium mb-4">
            Questions About Our AI Practices?
          </h2>
          <p className="text-white/50 text-[0.95rem] mb-8 max-w-md mx-auto">
            We welcome questions and feedback about our use of AI. Transparency
            is an ongoing conversation, not a one-time statement.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-teal text-white py-3 px-8 rounded-[6px] text-[0.9rem] font-semibold no-underline hover:bg-teal-light transition-all"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
