import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
        {divisions.map((division, n) => (
          <article key={division.slug} className="group relative overflow-hidden rounded-3xl border border-border bg-card">
            <div className="aspect-[16/7] overflow-hidden">
              <img src={division.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-90" />
            </div>
            <div className="relative p-8 md:p-10">
              <span className="absolute right-6 top-2 font-display text-8xl text-muted-foreground/10">0{n + 1}</span>
              <div className="h-1 w-16 bg-brand-gradient" />
              <h2 className="mt-6 text-5xl">{division.name}</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">{division.text}</p>
              <Link to="/divisions/$slug" params={{ slug: division.slug }} className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                Explore division <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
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
