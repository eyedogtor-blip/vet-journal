interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  dark?: boolean;
}

export function SectionHeader({ eyebrow, title, dark = false }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <div
        className={`text-[0.7rem] font-bold tracking-[0.15em] uppercase mb-3 ${
          dark ? "text-gold-light" : "text-teal"
        }`}
      >
        {eyebrow}
      </div>
      <div
        className={`font-serif text-[2.2rem] font-medium leading-[1.2] tracking-[-0.01em] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </div>
      <div
        className={`w-12 h-[2px] mt-4 animate-slide-right ${
          dark ? "bg-teal" : "bg-gold"
        }`}
      />
    </div>
  );
}
