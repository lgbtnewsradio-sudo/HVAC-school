export function ProsePage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-fg">{title}</h1>
      <p className="mt-1 text-sm text-subtle">Last updated {updated}</p>
      <div className="mt-8 space-y-4 leading-relaxed text-fg-2 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc">{children}</div>
    </div>
  );
}
