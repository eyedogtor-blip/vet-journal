import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "About — Mission & Scope",
  description:
    "Learn about [ Journal Name ]'s mission to advance veterinary science through AI-accelerated peer review while maintaining the highest standards of scientific rigor.",
};

export default function AboutPage() {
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
              About the Journal
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Mission & Scope
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              Advancing veterinary science through the responsible integration of
              artificial intelligence into the scholarly publishing process.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader eyebrow="Our Mission" title="Why We Exist" />
            <div className="space-y-6 text-[0.95rem] text-text-secondary leading-[1.8]">
              <p>
                [ Journal Name ] was founded on a simple premise: the scholarly
                publishing process in veterinary medicine is too slow, too
                opaque, and too resistant to the tools that could make it better.
                While the science of animal health advances rapidly, the
                infrastructure for disseminating that science has remained
                largely unchanged for decades.
              </p>
              <p>
                We are an independent, open-access, peer-reviewed journal that
                uses artificial intelligence to accelerate every stage of the
                editorial process — from manuscript intake and triage, through
                reviewer matching and guided peer review, to publication and
                dissemination. AI handles the mechanical work. Humans make every
                scientific judgment.
              </p>
              <p>
                Our editorial board comprises board-certified veterinary
                specialists, biostatisticians, and AI ethics advisors who
                collectively ensure that every published article meets the
                highest standards of scientific rigor, ethical conduct, and
                clinical relevance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-20 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader eyebrow="Scope" title="What We Publish" />
            <div className="space-y-6 text-[0.95rem] text-text-secondary leading-[1.8]">
              <p>
                [ Journal Name ] publishes original research, systematic reviews,
                case reports, technical notes, editorials, and commentaries across
                all disciplines of veterinary medicine. We welcome submissions
                covering:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {[
                "Small Animal Internal Medicine",
                "Surgery (Soft Tissue & Orthopedic)",
                "Ophthalmology",
                "Oncology & Hematology",
                "Dermatology",
                "Neurology & Neurosurgery",
                "Emergency & Critical Care",
                "Cardiology",
                "Anesthesiology & Pain Management",
                "Diagnostic Imaging & Radiology",
                "Clinical Pathology",
                "Dentistry & Oral Surgery",
                "Behavior & Welfare",
                "Nutrition & Metabolism",
                "Equine Medicine & Surgery",
                "Food Animal & Production Medicine",
                "Avian, Exotic & Zoological Medicine",
                "One Health & Comparative Medicine",
              ].map((specialty) => (
                <div
                  key={specialty}
                  className="flex items-center gap-3 py-2 px-4 bg-white rounded-md border border-border-light"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                  <span className="text-[0.85rem] text-text-primary font-medium">
                    {specialty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Policies */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow="Policies"
              title="Editorial Standards"
            />
            <div className="space-y-10">
              <div>
                <h3 className="font-serif text-[1.3rem] font-semibold text-navy mb-3">
                  Open Access Policy
                </h3>
                <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                  All articles published in [ Journal Name ] are immediately and
                  freely available to read, download, and share under the
                  Creative Commons Attribution 4.0 International License (CC BY
                  4.0). We believe that publicly funded research should be
                  publicly accessible.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.3rem] font-semibold text-navy mb-3">
                  Research Ethics
                </h3>
                <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                  All research involving animals must comply with institutional
                  and national guidelines for the care and use of animals.
                  Authors must provide evidence of IACUC (or equivalent
                  institutional ethics committee) approval. Clinical studies
                  involving client-owned animals must include documentation of
                  informed owner consent.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.3rem] font-semibold text-navy mb-3">
                  Conflicts of Interest
                </h3>
                <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                  All authors must disclose any financial or personal
                  relationships that could be perceived as influencing their
                  work. This includes funding sources, consulting arrangements,
                  patent holdings, and any other potential conflicts. Editors
                  and reviewers are similarly required to declare conflicts and
                  recuse themselves when appropriate.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[1.3rem] font-semibold text-navy mb-3">
                  Data Sharing
                </h3>
                <p className="text-[0.95rem] text-text-secondary leading-[1.8]">
                  We strongly encourage authors to make their research data
                  available in public repositories whenever possible. Data
                  availability statements are required for all original research
                  articles. We recognize that patient confidentiality and
                  proprietary concerns may limit data sharing in some cases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-cream-warm border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-3xl">
            <SectionHeader eyebrow="Contact" title="Get in Touch" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg border border-border-light">
                <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-3">
                  Editorial Office
                </h4>
                <p className="text-[0.9rem] text-text-secondary leading-[1.7]">
                  For questions about the editorial process, manuscript status,
                  or journal policies.
                </p>
                <p className="text-[0.9rem] text-teal font-semibold mt-3">
                  editorial@journalname.org
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border-light">
                <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-3">
                  Technical Support
                </h4>
                <p className="text-[0.9rem] text-text-secondary leading-[1.7]">
                  For issues with the submission system, account access, or
                  technical problems.
                </p>
                <p className="text-[0.9rem] text-teal font-semibold mt-3">
                  support@journalname.org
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
            Ready to Contribute?
          </h2>
          <p className="text-white/50 text-[0.95rem] mb-8 max-w-md mx-auto">
            Review our author guidelines and submit your manuscript today.
          </p>
          <Link
            href="/for-authors"
            className="inline-flex items-center gap-2 bg-teal text-white py-3 px-8 rounded-[6px] text-[0.9rem] font-semibold no-underline hover:bg-teal-light transition-all"
          >
            View Author Guidelines
          </Link>
        </div>
      </section>
    </>
  );
}
