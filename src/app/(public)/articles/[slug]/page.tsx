import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Article",
  description: "Read this peer-reviewed veterinary research article.",
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-8">
        <div className="max-w-3xl mx-auto bg-white p-12 rounded-lg border border-border-light text-center">
          <div className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-4">
            Article Reader
          </div>
          <h1 className="font-serif text-[1.8rem] font-medium text-navy mb-4">
            Article View Coming Soon
          </h1>
          <p className="text-text-tertiary text-[0.9rem] leading-[1.7] mb-6">
            The full article reader with proper academic formatting, citation
            tools, and PDF download will be implemented in a future phase.
          </p>
          <p className="text-[0.82rem] text-text-tertiary font-mono">
            Slug: {slug}
          </p>
          <a
            href="/"
            className="inline-block mt-6 text-teal font-semibold text-[0.9rem] no-underline hover:underline"
          >
            &larr; Back to Homepage
          </a>
        </div>
      </div>
    </section>
  );
}
