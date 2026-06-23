export function SectionHeading({ tag, title, light = false }: { tag: string; title: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.24em] ${light ? 'text-accent' : 'text-primary'}`}>{tag}</p>
      <h2 className={`mt-3 font-display text-3xl font-black tracking-tight md:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
      <div className="mx-auto mt-5 h-1 w-16 bg-accent" />
    </div>
  );
}
