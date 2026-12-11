import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { divisions } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/divisions")({
  head: () => seo("Our Divisions", "Wonder Music, Wonder Management, Wonder Fashion and Wonder Production – four connected divisions."),
  component: Divisions,
});

function Divisions() {
  return (
    <>
      <PageHero eyebrow="Our Divisions" title="One company. Connected services." text="Four connected divisions supported by the wider Wonder Services platform." />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:grid-cols-2">
        {divisions.map((d, n) => (
          <article key={d.name} className="relative overflow-hidden rounded-3xl border border-border bg-card p-10">
            <span className="absolute right-6 top-4 font-display text-8xl text-muted-foreground/10">0{n + 1}</span>
            <div className="h-1 w-16 bg-brand-gradient" />
            <h2 className="mt-6 text-5xl">{d.name}</h2>
            <p className="mt-3 text-muted-foreground">{d.text}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl bg-brand-gradient p-10 text-primary-foreground">
          <h2 className="text-4xl">Beyond the core</h2>
          <p className="mt-2 max-w-3xl font-medium">In addition to these core divisions, Wonder Services offers tours and travel coordination and commercial cleaning services, broadening our ability to support clients with different operational and project needs.</p>
        </div>
      </section>
    </>
  );
}
