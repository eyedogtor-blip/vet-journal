export default async function ReviewManuscript({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="text-center py-20">
      <div className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-teal mb-4">Dashboard</div>
      <h1 className="font-serif text-[2rem] font-medium text-navy mb-4">Review Manuscript</h1>
      <p className="text-text-tertiary text-[0.9rem]">
        Review for manuscript <span className="font-medium text-navy">{id}</span> will be implemented in a future phase.
      </p>
    </div>
  );
}
