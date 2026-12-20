import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ARTIST_LANGUAGES, songs, thumb, watchUrl } from "@/lib/site-data";
import { Link } from "@tanstack/react-router";

const slides = songs.slice(0, 6);

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const s = slides[i] ?? slides[0]!;
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  const poster = s.poster ?? thumb(s.id);

  return (
    <section className="relative overflow-hidden border-b border-border" aria-roledescription="carousel" aria-label="Latest releases">
      <img src={poster} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl" />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:py-20">
        <div key={s.id} className="animate-in fade-in slide-in-from-left-4 duration-700">
          <p className="inline-block rounded-full border border-primary/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{s.tag}</p>
          <h1 className="mt-5 text-7xl leading-[0.9] md:text-8xl xl:text-9xl">
            <span className="text-brand-gradient">{s.title}</span>
          </h1>
          <p className="mt-3 font-display text-3xl tracking-wide text-muted-foreground">{s.artist}</p>
          <p className="mt-5 max-w-lg text-muted-foreground">Fresh music from Wonder Music — Stviez Osito sings in {ARTIST_LANGUAGES}, taking his sound to the next level.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={watchUrl(s.id)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-semibold text-primary-foreground glow-brand">
              <Play className="h-4 w-4 fill-current" /> Listen now
            </a>
            <Link to="/media" className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary">All music</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <a href={watchUrl(s.id)} target="_blank" rel="noreferrer" aria-label={`Listen to ${s.title} on YouTube`} key={s.id} className="group relative block aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-card glow-brand animate-in fade-in zoom-in-95 duration-700">
            <img src={poster} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
            <img src={poster} alt={`${s.title} official artwork`} className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" fetchPriority="high" />
            <span className="absolute inset-0 grid place-items-center bg-background/40 opacity-0 transition-opacity group-hover:opacity-100"><span className="grid h-16 w-16 place-items-center rounded-full bg-brand-gradient text-primary-foreground"><Play className="h-7 w-7 fill-current" /></span></span>
          </a>
        </div>
      </div>
      <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-4 pb-8">
        <button onClick={() => go(-1)} className="rounded-full border border-border p-2 hover:border-primary" aria-label="Previous slide"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => go(1)} className="rounded-full border border-border p-2 hover:border-primary" aria-label="Next slide"><ChevronRight className="h-5 w-5" /></button>
        <button onClick={() => setPaused(!paused)} className="rounded-full border border-border p-2 hover:border-primary" aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
          {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
        </button>
        <div className="ml-2 flex gap-2">
          {slides.map((x, n) => (
            <button key={x.id} onClick={() => setI(n)} aria-label={`Go to ${x.title}`}
              className={`h-1.5 rounded-full transition-all ${n === i ? "w-10 bg-brand-gradient" : "w-5 bg-muted-foreground/40"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
