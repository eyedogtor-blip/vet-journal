import Link from "next/link";
import { SectionHeader, ArticleCard } from "@/components/ui";

function HeroSection() {
  return (
    <section className="bg-navy relative overflow-hidden py-20 lg:py-20 md:py-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(42,125,140,0.08)_0%,transparent_60%),radial-gradient(ellipse_at_80%_20%,rgba(196,154,42,0.05)_0%,transparent_50%)]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-8 relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 items-center">
          {/* Hero text */}
          <div>
            <h1 className="font-serif text-[2.2rem] sm:text-[2.8rem] lg:text-[3.2rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Advancing Veterinary Science
              <br />
              with <em className="text-gold-light">Precision and Speed</em>
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[540px] mb-8">
              An AI-first peer-reviewed journal where artificial intelligence
              accelerates the editorial process — and a world-class editorial
              board ensures every publication meets the highest standard of
              scientific rigor.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <Link
                href="/for-authors"
                className="inline-flex items-center gap-2 bg-teal text-white py-[0.85rem] px-7 rounded-[6px] text-[0.9rem] font-semibold no-underline tracking-[0.02em] hover:bg-teal-light hover:-translate-y-px transition-all"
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
                Submit a Manuscript
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 bg-transparent text-white/70 py-[0.85rem] px-7 rounded-[6px] text-[0.9rem] font-medium no-underline border border-white/15 hover:border-white/30 hover:text-white transition-all"
              >
                Read Current Issue
              </Link>
            </div>
          </div>

          {/* Featured article card */}
          <div className="hidden lg:block bg-white/[0.04] border border-white/[0.08] rounded-xl p-8 backdrop-blur-[8px]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.06]">
              <span className="bg-[rgba(196,154,42,0.15)] text-gold-light text-[0.65rem] font-bold tracking-[0.12em] uppercase py-[0.3rem] px-[0.65rem] rounded-[4px]">
                Featured Article
              </span>
              <span className="text-[0.8rem] text-white/40 font-medium">
                March 2026
              </span>
            </div>
            <div className="font-serif text-[1.35rem] text-white font-medium leading-[1.35] mb-3">
              Comparative Efficacy of Novel Monoclonal Antibody Therapy Versus
              Oclacitinib for Canine Atopic Dermatitis: A Multicenter Randomized
              Controlled Trial
            </div>
            <div className="text-[0.8rem] text-white/45 mb-4">
              Martinez-Chen R, Okafor AE, Lindstr&ouml;m H, et al.
            </div>
            <div className="flex gap-4 flex-wrap">
              <span className="text-[0.7rem] font-semibold tracking-[0.06em] uppercase py-1 px-[0.6rem] rounded-[3px] bg-[rgba(42,125,140,0.12)] text-teal-light">
                Original Research
              </span>
              <span className="text-[0.7rem] font-semibold tracking-[0.06em] uppercase py-1 px-[0.6rem] rounded-[3px] bg-white/[0.06] text-white/50">
                Dermatology
              </span>
              <span className="text-[0.7rem] font-semibold tracking-[0.06em] uppercase py-1 px-[0.6rem] rounded-[3px] bg-white/[0.06] text-white/50">
                n = 342
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsBar() {
  const metrics = [
    { value: "127", label: "Articles Published" },
    { value: "14", unit: "days", label: "Avg. Time to First Decision" },
    { value: "4.2", unit: "min", label: "AI Triage Turnaround" },
    { value: "92", unit: "%", label: "Reviewer Satisfaction" },
    { value: "100", unit: "%", label: "Open Access" },
  ];

  return (
    <div className="bg-white border-b border-border py-6">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`relative ${i >= 3 ? "hidden lg:block" : ""} ${
                i < metrics.length - 1
                  ? "after:hidden lg:after:block after:absolute after:right-[-1rem] after:top-[15%] after:h-[70%] after:w-px after:bg-border"
                  : ""
              }`}
            >
              <div className="font-serif text-[2rem] font-semibold text-navy leading-none mb-1">
                {metric.value}
                {metric.unit && (
                  <span className="text-[1.1rem] text-teal font-medium">
                    {" "}
                    {metric.unit}
                  </span>
                )}
              </div>
              <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.1em] font-semibold">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LatestArticlesSection() {
  const articles = [
    {
      slug: "ml-feline-hcm-detection",
      title:
        "Machine Learning\u2013Assisted Detection of Feline Hypertrophic Cardiomyopathy from Standard Thoracic Radiographs",
      authors: "Nakamura K, Blackwell DR, Espinoza-Vega M, Johannsen TL",
      abstract:
        "A convolutional neural network trained on 8,400 annotated feline thoracic radiographs achieved 94.3% sensitivity and 91.7% specificity for detecting radiographic features consistent with hypertrophic cardiomyopathy, significantly outperforming general practitioner interpretation.",
      articleType: "Original Research",
      specialty: "Cardiology",
      tags: ["Cardiology", "Feline", "AI/ML"],
      publishedAt: "Mar 8, 2026",
    },
    {
      slug: "antimicrobial-stewardship-surgery",
      title:
        "Antimicrobial Stewardship in Veterinary Surgery: A Systematic Review of Perioperative Prophylaxis Protocols Across Species",
      authors: "Oduya FO, Reinhardt S, Zhao M, Patel AN, Kim JS",
      abstract:
        "This systematic review evaluated 62 studies across canine, equine, and bovine surgical populations, identifying significant protocol heterogeneity and opportunities for evidence-based standardization of perioperative antimicrobial prophylaxis.",
      articleType: "Review Article",
      specialty: "Surgery",
      tags: ["Surgery", "Multi-Species"],
      publishedAt: "Mar 5, 2026",
    },
    {
      slug: "phacoemulsification-red-tailed-hawk",
      title:
        "Successful Management of Bilateral Phacoemulsification in a Red-Tailed Hawk (<em>Buteo jamaicensis</em>) with Post-Traumatic Cataracts",
      authors: "Welch PA, Torres-Garcia NR, Adeyemi BO",
      abstract:
        "We describe the surgical technique, perioperative management, and 18-month follow-up of bilateral phacoemulsification in a red-tailed hawk, demonstrating restoration of functional vision and successful return to a wildlife education program.",
      articleType: "Case Report",
      specialty: "Ophthalmology",
      tags: ["Ophthalmology", "Avian"],
      publishedAt: "Feb 28, 2026",
    },
    {
      slug: "ascend-competency-framework",
      title:
        "Validation of a Point-of-Care Competency Assessment Framework for Veterinary Nursing: The ASCEND Model",
      authors: "Barrett CL, Kowalski MH, Okonkwo NE, Singh RJ",
      abstract:
        "We present the first multi-site validation study of the ASCEND competency framework across 28 veterinary hospitals, demonstrating strong inter-rater reliability (\u03BA = 0.84) and significant correlation with clinical outcome metrics including patient safety events.",
      articleType: "Technical Note",
      specialty: "Education",
      tags: ["Education", "Nursing"],
      publishedAt: "Feb 22, 2026",
    },
  ];

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-8">
        <SectionHeader eyebrow="Latest Research" title="Recently Published" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Submission & Triage",
      description:
        "Manuscript submitted via guided wizard. AI performs scope check, structural review, and statistical methodology screening within minutes.",
      badge: "AI-Assisted \u00B7 4 min avg",
      badgeType: "ai" as const,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-teal-light fill-none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Reviewer Matching",
      description:
        "AI analyzes manuscript topics and methods, cross-references reviewer expertise, checks conflicts, and ranks optimal reviewer candidates.",
      badge: "Editor Selects Final",
      badgeType: "human" as const,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-teal-light fill-none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Guided Review",
      description:
        "Reviewers receive AI-generated scaffolding with targeted questions specific to each manuscript \u2014 no pre-filled answers, only sharper prompts.",
      badge: "Reviewer Writes All",
      badgeType: "human" as const,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-teal-light fill-none"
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
      number: "04",
      title: "Decision & Publication",
      description:
        "Editor makes final decision with full authority. AI drafts communication and enhances published articles with plain-language summaries and metadata.",
      badge: "Editor Final Authority",
      badgeType: "human" as const,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-teal-light fill-none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="16 12 12 8 8 12" />
          <line x1="12" y1="16" x2="12" y2="8" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 bg-navy relative overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="container mx-auto px-8 relative z-[1]">
        <SectionHeader
          eyebrow="Our Process"
          title="AI-Accelerated, Human-Governed"
          dark
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 sm:p-6 bg-white/[0.03] border border-white/[0.06] rounded-lg hover:bg-white/[0.06] hover:border-white/10 hover:-translate-y-[2px] transition-all"
            >
              <div className="font-mono text-[0.65rem] text-gold-light tracking-[0.1em] mb-4 opacity-70">
                {step.number}
              </div>
              <div className="w-10 h-10 rounded-lg bg-[rgba(42,125,140,0.15)] flex items-center justify-center mb-4">
                {step.icon}
              </div>
              <div className="font-serif text-[1.15rem] font-semibold text-white mb-2">
                {step.title}
              </div>
              <div className="text-[0.82rem] text-white/45 leading-[1.6]">
                {step.description}
              </div>
              <div
                className={`inline-flex items-center gap-[0.35rem] mt-4 text-[0.6rem] font-bold tracking-[0.1em] uppercase py-1 px-[0.6rem] rounded-[3px] ${
                  step.badgeType === "ai"
                    ? "bg-[rgba(42,125,140,0.12)] text-teal-light"
                    : "bg-[rgba(196,154,42,0.15)] text-gold-light"
                }`}
              >
                <span className="w-[5px] h-[5px] rounded-full bg-current animate-pulse-subtle" />
                {step.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialBoardPreview() {
  const members = [
    {
      initials: "EiC",
      role: "Editor-in-Chief",
      name: "[ Name ]",
      credentials: "DVM, PhD, DACVIM",
      department: "Internal Medicine",
      institution: "University Placeholder",
    },
    {
      initials: "AE",
      role: "Associate Editor",
      name: "[ Name ]",
      credentials: "DVM, DACVS",
      department: "Soft Tissue Surgery",
      institution: "University Placeholder",
    },
    {
      initials: "AE",
      role: "Associate Editor",
      name: "[ Name ]",
      credentials: "BVSc, PhD, DECVN",
      department: "Neurology",
      institution: "University Placeholder",
    },
    {
      initials: "SA",
      role: "Statistical Advisor",
      name: "[ Name ]",
      credentials: "PhD, MStat",
      department: "Biostatistics & AI Ethics",
      institution: "University Placeholder",
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-border">
      <div className="container mx-auto px-8">
        <SectionHeader eyebrow="Leadership" title="Editorial Board" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, i) => (
            <div
              key={i}
              className="text-center p-8 border border-border-light rounded-lg hover:border-border hover:shadow-[0_2px_16px_rgba(15,26,46,0.04)] transition-all"
            >
              <div className="w-[72px] h-[72px] rounded-full mx-auto mb-4 bg-gradient-to-br from-navy-light to-navy-mid flex items-center justify-center font-serif text-[1.4rem] text-white/80 font-semibold relative">
                {member.initials}
                <div className="absolute inset-[-3px] rounded-full border-2 border-border-light" />
              </div>
              <div className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold mb-1">
                {member.role}
              </div>
              <div className="font-serif text-[1.1rem] font-semibold text-navy mb-[0.15rem]">
                {member.name}
              </div>
              <div className="text-[0.72rem] text-teal font-semibold tracking-[0.03em] mb-2">
                {member.credentials}
              </div>
              <div className="text-[0.78rem] text-text-tertiary leading-[1.4]">
                {member.department}
                <br />
                {member.institution}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransparencyBanner() {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-[auto_1fr] gap-8 items-center p-8 border border-border rounded-lg bg-gradient-to-br from-cream to-white max-sm:grid-cols-1">
          <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 stroke-gold-light fill-none"
              strokeWidth="1.5"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <div>
            <h3 className="font-serif text-[1.2rem] font-semibold text-navy mb-1">
              Full AI Transparency
            </h3>
            <p className="text-[0.85rem] text-text-secondary leading-[1.6]">
              Every AI-assisted action in our editorial process is logged,
              auditable, and documented. We publish exactly how AI is used at
              each stage — because trust in science demands it.{" "}
              <Link
                href="/ai-transparency"
                className="text-teal no-underline font-semibold hover:underline"
              >
                Read our AI Transparency Statement &rarr;
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-cream-warm border-t border-b border-border text-center py-20 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-border to-transparent" />
      <div className="container mx-auto px-8">
        <div className="font-serif text-[2.4rem] font-medium text-navy mb-4 tracking-[-0.01em]">
          Ready to Publish?
        </div>
        <div className="text-[1rem] text-text-secondary max-w-[560px] mx-auto mb-8 leading-[1.7]">
          Submit your manuscript and receive an AI-powered triage report within
          minutes. Our editorial board will guide your work through a rigorous,
          transparent review process — faster than you&apos;ve ever experienced.
        </div>
        <Link
          href="/for-authors"
          className="inline-flex items-center gap-2 bg-teal text-white py-4 px-10 rounded-[6px] text-[1rem] font-semibold no-underline tracking-[0.02em] hover:bg-teal-light hover:-translate-y-px transition-all"
        >
          <svg
            width="18"
            height="18"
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
        <div className="flex justify-center gap-12 mt-10 max-sm:flex-col max-sm:gap-4">
          <div className="text-center">
            <div className="font-serif text-[1.5rem] font-semibold text-teal">
              &lt; 15 min
            </div>
            <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
              To Submit
            </div>
          </div>
          <div className="text-center">
            <div className="font-serif text-[1.5rem] font-semibold text-teal">
              &lt; 5 min
            </div>
            <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
              AI Triage Report
            </div>
          </div>
          <div className="text-center">
            <div className="font-serif text-[1.5rem] font-semibold text-teal">
              14 days
            </div>
            <div className="text-[0.72rem] text-text-tertiary uppercase tracking-[0.08em] font-semibold">
              Avg. First Decision
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsBar />
      <LatestArticlesSection />
      <ProcessSection />
      <EditorialBoardPreview />
      <TransparencyBanner />
      <CTASection />
    </>
  );
}
