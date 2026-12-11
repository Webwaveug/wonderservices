export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 opacity-20 bg-brand-gradient blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-6xl md:text-8xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-5xl md:text-6xl">{title}</h2>
      {text && <p className="mt-3 max-w-2xl text-muted-foreground">{text}</p>}
    </div>
  );
}
