import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Editorial Board",
  description:
    "Meet the editorial board of [ Journal Name ] — board-certified veterinary specialists, biostatisticians, and AI ethics advisors ensuring the highest standards of scientific rigor.",
};

interface BoardMember {
  initials: string;
  name: string;
  credentials: string;
  role: string;
  roleLabel: string;
  specialty: string;
  institution: string;
  bio: string;
}

const editorInChief: BoardMember = {
  initials: "EiC",
  name: "[ Editor-in-Chief ]",
  credentials: "DVM, PhD, DACVIM (SAIM)",
  role: "editor-in-chief",
  roleLabel: "Editor-in-Chief",
  specialty: "Small Animal Internal Medicine",
  institution: "University Placeholder",
  bio: "Board-certified internist with over 20 years of experience in academic veterinary medicine. Research focuses on immune-mediated diseases and clinical trial methodology. Former associate editor at a leading veterinary journal.",
};

const associateEditors: BoardMember[] = [
  {
    initials: "AE",
    name: "[ Associate Editor 1 ]",
    credentials: "DVM, DACVS-SA",
    role: "associate-editor",
    roleLabel: "Associate Editor",
    specialty: "Small Animal Soft Tissue Surgery",
    institution: "University Placeholder",
    bio: "Specializes in minimally invasive surgery and surgical oncology. Published extensively on laparoscopic and thoracoscopic techniques in small animals.",
  },
  {
    initials: "AE",
    name: "[ Associate Editor 2 ]",
    credentials: "BVSc, PhD, DECVN",
    role: "associate-editor",
    roleLabel: "Associate Editor",
    specialty: "Veterinary Neurology",
    institution: "University Placeholder",
    bio: "European-certified veterinary neurologist with research interests in epilepsy, neurodegenerative diseases, and advanced neuroimaging techniques in companion animals.",
  },
  {
    initials: "AE",
    name: "[ Associate Editor 3 ]",
    credentials: "DVM, MS, DACVO",
    role: "associate-editor",
    roleLabel: "Associate Editor",
    specialty: "Veterinary Ophthalmology",
    institution: "University Placeholder",
    bio: "Board-certified ophthalmologist specializing in corneal diseases and microsurgical techniques. Active in clinical research on novel therapies for ocular surface disease.",
  },
];

const sectionEditors: BoardMember[] = [
  {
    initials: "SE",
    name: "[ Section Editor 1 ]",
    credentials: "DVM, DACVECC",
    role: "section-editor",
    roleLabel: "Section Editor, Emergency & Critical Care",
    specialty: "Emergency & Critical Care",
    institution: "University Placeholder",
    bio: "Leads clinical research in veterinary emergency medicine, with focus on sepsis, trauma, and point-of-care diagnostics.",
  },
  {
    initials: "SE",
    name: "[ Section Editor 2 ]",
    credentials: "DVM, PhD, DACVD",
    role: "section-editor",
    roleLabel: "Section Editor, Dermatology",
    specialty: "Dermatology",
    institution: "University Placeholder",
    bio: "Researches allergic skin disease in companion animals, with expertise in immunotherapy and emerging biological therapies.",
  },
];

const advisors: BoardMember[] = [
  {
    initials: "SA",
    name: "[ Statistical Advisor ]",
    credentials: "PhD, MStat",
    role: "statistical-advisor",
    roleLabel: "Statistical Advisor",
    specialty: "Biostatistics & Epidemiology",
    institution: "University Placeholder",
    bio: "Biostatistician with extensive experience in veterinary clinical trial design, meta-analysis, and statistical methodology review for peer-reviewed journals.",
  },
  {
    initials: "AI",
    name: "[ AI Ethics Advisor ]",
    credentials: "PhD, JD",
    role: "ai-ethics-advisor",
    roleLabel: "AI Ethics Advisor",
    specialty: "AI Ethics & Science Policy",
    institution: "University Placeholder",
    bio: "Expert in the ethical deployment of AI in scientific research and publishing. Advises on responsible AI integration, algorithmic transparency, and bias mitigation.",
  },
];

function BoardCard({ member }: { member: BoardMember }) {
  return (
    <div className="bg-white border border-border-light rounded-lg p-8 hover:border-border hover:shadow-[0_2px_16px_rgba(15,26,46,0.04)] transition-all">
      <div className="flex items-start gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy-light to-navy-mid flex items-center justify-center font-serif text-[1.2rem] text-white/80 font-semibold relative flex-shrink-0">
          {member.initials}
          <div className="absolute inset-[-3px] rounded-full border-2 border-border-light" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[0.65rem] font-bold tracking-[0.1em] uppercase text-gold mb-1">
            {member.roleLabel}
          </div>
          <div className="font-serif text-[1.15rem] font-semibold text-navy mb-[0.15rem]">
            {member.name}
          </div>
          <div className="text-[0.75rem] text-teal font-semibold tracking-[0.03em] mb-1">
            {member.credentials}
          </div>
          <div className="text-[0.78rem] text-text-tertiary mb-3">
            {member.specialty} · {member.institution}
          </div>
          <p className="text-[0.82rem] text-text-secondary leading-[1.6]">
            {member.bio}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EditorialBoardPage() {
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
              Leadership
            </div>
            <h1 className="font-serif text-[2.5rem] md:text-[3rem] font-medium text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Editorial Board
            </h1>
            <p className="text-[1.05rem] text-white/60 leading-[1.7] max-w-[600px]">
              Board-certified specialists and experienced researchers who ensure
              every published article meets the highest standards of veterinary
              science.
            </p>
          </div>
        </div>
      </section>

      {/* Editor-in-Chief */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl">
            <SectionHeader
              eyebrow="Editor-in-Chief"
              title="Journal Leadership"
            />
            <BoardCard member={editorInChief} />
          </div>
        </div>
      </section>

      {/* Associate Editors */}
      <section className="py-16 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl">
            <SectionHeader
              eyebrow="Associate Editors"
              title="Senior Editorial Team"
            />
            <div className="space-y-4">
              {associateEditors.map((member) => (
                <BoardCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Editors */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl">
            <SectionHeader
              eyebrow="Section Editors"
              title="Specialty Leadership"
            />
            <div className="space-y-4">
              {sectionEditors.map((member) => (
                <BoardCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="py-16 bg-cream border-t border-border">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl">
            <SectionHeader
              eyebrow="Advisory Board"
              title="Statistical & Ethics Advisors"
            />
            <div className="space-y-4">
              {advisors.map((member) => (
                <BoardCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy text-center">
        <div className="container mx-auto px-8">
          <h2 className="font-serif text-[1.8rem] text-white font-medium mb-4">
            Interested in Joining Our Team?
          </h2>
          <p className="text-white/50 text-[0.95rem] mb-8 max-w-md mx-auto">
            We are always seeking qualified reviewers in all veterinary
            specialties.
          </p>
          <a
            href="/for-reviewers"
            className="inline-flex items-center gap-2 bg-teal text-white py-3 px-8 rounded-[6px] text-[0.9rem] font-semibold no-underline hover:bg-teal-light transition-all"
          >
            Learn About Reviewing
          </a>
        </div>
      </section>
    </>
  );
}
