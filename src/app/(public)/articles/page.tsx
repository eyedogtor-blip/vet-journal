import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Articles — Browse & Search",
  description:
    "Browse published articles in [ Journal Name ]. Filter by specialty, article type, and keywords.",
};

export default function ArticlesPage() {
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
              Archive
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Published Articles
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              Browse our collection of peer-reviewed veterinary research. All
              articles are open access under CC BY 4.0.
            </p>
          </div>
        </div>
      </section>

      {/* Placeholder - will be replaced with dynamic content */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-8">
          <SectionHeader eyebrow="All Articles" title="Browse by Specialty" />
          <div className="bg-white p-12 rounded-lg border border-border-light text-center">
            <p className="text-text-tertiary text-[0.9rem]">
              Article browser with search, filtering, and sorting will be
              implemented in a future phase. Sample articles are available on the{" "}
              <a href="/" className="text-teal font-semibold no-underline hover:underline">
                homepage
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
