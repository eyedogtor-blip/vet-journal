import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream">
      {/* Dashboard header */}
      <header className="bg-white border-b border-border px-8 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="no-underline">
            <span className="font-serif text-[1.3rem] font-semibold text-navy">
              [ Journal Name ]
            </span>
          </Link>
          <span className="text-[0.75rem] text-text-tertiary font-mono tracking-[0.05em]">
            DASHBOARD · COMING SOON
          </span>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-8 py-12">{children}</main>
    </div>
  );
}
