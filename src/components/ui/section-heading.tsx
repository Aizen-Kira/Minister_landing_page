export function SectionHeading({ tag, title, light = false }: { tag: string; title: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">{tag}</p>
      <h2 className={`mt-2 text-3xl font-bold md:text-4xl ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
      <div className="mx-auto mt-4 h-1 w-12 bg-accent" />
    </div>
  );
}
