import Link from "next/link";

export function TopBar() {
  return (
    <div className="bg-navy py-2 text-[0.75rem] text-white/50 tracking-[0.08em] uppercase font-medium">
      <div className="container mx-auto px-8 flex justify-between items-center">
        <span>ISSN 0000-0000 · Open Access · Peer Reviewed</span>
        <div className="flex gap-6 max-sm:hidden">
          <Link
            href="/login"
            className="text-white/60 hover:text-gold-light transition-colors no-underline"
          >
            Author Login
          </Link>
          <Link
            href="/login"
            className="text-white/60 hover:text-gold-light transition-colors no-underline"
          >
            Reviewer Portal
          </Link>
          <Link
            href="/login"
            className="text-white/60 hover:text-gold-light transition-colors no-underline"
          >
            Editor Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
