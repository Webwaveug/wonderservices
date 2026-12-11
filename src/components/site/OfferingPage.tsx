import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Offering } from "@/lib/site-data";

export function OfferingPage({ offering, kind }: { offering: Offering; kind: "division" | "service" }) {
  const base = kind === "division" ? "/divisions" : "/services";
  const eyebrow = kind === "division" ? "Our Divisions" : "Our Services";

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <img src={offering.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 blur-sm" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/95 to-background/50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:py-24">
          <div>
            <Link to={base} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> {eyebrow}
            </Link>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-primary">Wonder Services Limited</p>
            <h1 className="mt-3 text-6xl md:text-8xl">{offering.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{offering.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/booking" className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-bold text-primary-foreground glow-brand">
                Book this service <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary">Ask a question</Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border glow-brand">
            <img src={offering.image} alt={`${offering.name} at Wonder Services`} className="aspect-[4/3] h-full w-full object-cover" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">How we help</p>
          <h2 className="mt-3 text-5xl md:text-6xl">Built around your goals.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{offering.description}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Every assignment begins with a conversation about your audience, timing, budget and desired outcome. We then agree a clear scope and coordinate the work with professional communication from start to finish.</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-3xl">What we can cover</h2>
          <ul className="mt-6 space-y-4">
            {offering.points.map((point) => (
              <li key={point} className="flex items-center gap-3 border-b border-border pb-4 last:border-0">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-primary-foreground"><Check className="h-4 w-4" /></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 text-primary-foreground md:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.25em]">Start a conversation</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl md:text-6xl">Ready to plan your {kind === "service" ? "project" : "next move"}?</h2>
            <Link to="/booking" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 font-bold text-foreground">
              Make a booking <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
