import Link from "next/link";

interface ArticleCardProps {
  slug: string;
  title: string;
  authors: string;
  abstract: string;
  articleType: string;
  specialty: string;
  tags: string[];
  publishedAt: string;
  isOpenAccess?: boolean;
}

export function ArticleCard({
  slug,
  title,
  authors,
  abstract,
  articleType,
  tags,
  publishedAt,
  isOpenAccess = true,
}: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${slug}`}
      className="group block bg-white border border-border-light rounded-lg p-7 transition-all duration-300 cursor-pointer relative overflow-hidden no-underline hover:border-teal hover:shadow-[0_4px_24px_rgba(15,26,46,0.06)] hover:-translate-y-[2px]"
    >
      {/* Left accent bar */}
      <div className="absolute top-0 left-0 w-[3px] h-full bg-teal scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />

      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <span className="text-[0.65rem] font-bold tracking-[0.1em] uppercase text-teal bg-[rgba(42,125,140,0.12)] py-[0.2rem] px-2 rounded-[3px]">
          {articleType}
        </span>
        {isOpenAccess && (
          <span className="inline-flex items-center gap-[0.3rem] text-[0.6rem] font-bold tracking-[0.08em] uppercase text-gold">
            <span className="w-[6px] h-[6px] bg-gold rounded-full" />
            Open Access
          </span>
        )}
      </div>

      {/* Title */}
      <h3
        className="font-serif text-[1.25rem] font-semibold text-navy leading-[1.35] mb-[0.6rem]"
        dangerouslySetInnerHTML={{ __html: title }}
      />

      {/* Authors */}
      <p className="text-[0.82rem] text-text-secondary mb-3 leading-[1.5]">
        {authors}
      </p>

      {/* Abstract */}
      <p className="text-[0.85rem] text-text-tertiary leading-[1.6] mb-4 line-clamp-3">
        {abstract}
      </p>

      {/* Footer */}
      <div className="flex justify-between items-center pt-3 border-t border-border-light">
        <div className="flex gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-text-tertiary bg-cream py-[0.15rem] px-2 rounded-[3px]"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="text-[0.75rem] text-text-tertiary">{publishedAt}</span>
      </div>
    </Link>
  );
}
