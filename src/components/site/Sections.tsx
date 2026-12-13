import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, Megaphone, Mic2, Music, Plane, Shirt, Sparkles, Speaker, ShoppingBag, Youtube, Check } from "lucide-react";
const EBAY = "https://www.ebay.com/usr/osste-12?mkcid=16&mkevt=1&mkrid=711-127632-2357-0&ssspo=Dv2POlvZRp-&sssrc=4675625&ssuid=Dv2POlvZRp-&stype=1&widget_ver=artemis&media=COPY";
const AMAZON_MUSIC = "https://music.amazon.com/artists/B08CCKFH2H?ref=dm_sh_ESwaMccVx1olCUWClRp6e96Uk";
import { services, songs, thumb, watchUrl, YOUTUBE_CHANNEL } from "@/lib/site-data";
import { SectionTitle } from "./PageHero";
import tee from "@/assets/tee.jpg.asset.json";
import hoodie from "@/assets/hoodie.jpg.asset.json";
import cap from "@/assets/cap.jpg.asset.json";
import tote from "@/assets/tote.jpg.asset.json";
import teeWhite from "@/assets/tee-white.jpg.asset.json";
import teeRed from "@/assets/tee-red.jpg.asset.json";
import hoodieWhite from "@/assets/hoodie-white.jpg.asset.json";
import hoodieRed from "@/assets/hoodie-red.jpg.asset.json";
import capWhite from "@/assets/cap-white.jpg.asset.json";
import capRed from "@/assets/cap-red.jpg.asset.json";
import toteWhite from "@/assets/tote-white.jpg.asset.json";
import toteRed from "@/assets/tote-red.jpg.asset.json";

const icons = { Music, Mic2, Sparkles, Speaker, Shirt, Plane, Building2, Megaphone };

export function ServiceCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => {
        const Icon = icons[service.icon];
        return (
          <article key={service.slug} className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50">
            <div className="aspect-[16/9] overflow-hidden">
              <img src={service.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100" />
            </div>
            <div className="p-6">
              <span className="-mt-12 relative grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-5 text-3xl">{service.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.text}</p>
              <ul className="mt-4 space-y-1 text-sm">
                {service.points.slice(0, 3).map((point) => <li key={point} className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" />{point}</li>)}
              </ul>
              <Link to="/services/$slug" params={{ slug: service.slug }} className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                Explore service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        );
      })}
      <Link to="/contact" className="grid min-h-64 place-items-center rounded-2xl bg-brand-gradient p-6 text-center text-primary-foreground">
        <span><span className="block font-display text-4xl">Start a project</span><span className="text-sm font-semibold">Talk to our team →</span></span>
      </Link>
    </div>
  );
}

const merch = [
  { name: "Wonder Music Tee", price: "$30", img: tee.url, white: teeWhite.url, red: teeRed.url },
  { name: "Next Level Hoodie", price: "$60", img: hoodie.url, white: hoodieWhite.url, red: hoodieRed.url },
  { name: "Crown Snapback", price: "$25", img: cap.url, white: capWhite.url, red: capRed.url },
  { name: "Wonder Tote Bag", price: "$20", img: tote.url, white: toteWhite.url, red: toteRed.url },
];

export function MerchSection() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const updatePreference = () => setPlaying(!preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);
  return (
    <section data-merch-playing={playing} className="mx-auto max-w-7xl px-4 py-20">
      <SectionTitle eyebrow="Royce Khan Garments" title="Official Merchandise" text="Wear the crown. Official Wonder Music merch, designed and printed by our fashion division." />
      <button type="button" onClick={() => setPlaying((value) => !value)} className="mb-6 rounded-full border border-border px-5 py-2 text-sm font-semibold hover:border-primary">
        {playing ? "Pause colour previews" : "Play colour previews"}
      </button>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {merch.map((m) => (
          <article key={m.name} className="group merch-product overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-square overflow-hidden">
              <img src={m.img} alt={`${m.name} in black`} loading="lazy" className="h-full w-full object-cover" />
              <img src={m.white} alt={`${m.name} in white`} loading="lazy" className="merch-variant merch-variant-white absolute inset-0 h-full w-full object-cover opacity-0" />
              <img src={m.red} alt={`${m.name} in red`} loading="lazy" className="merch-variant merch-variant-red absolute inset-0 h-full w-full object-cover opacity-0" />
              <div className="pointer-events-none absolute bottom-3 left-3 flex gap-1.5" aria-hidden>
                {["bg-background", "bg-foreground", "bg-brand-red"].map((c) => <span key={c} className={`h-4 w-4 rounded-full border border-border ${c}`} />)}
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <div className="min-w-0"><h3 className="truncate text-2xl">{m.name}</h3><p className="font-semibold text-primary">{m.price}</p></div>
              <a href={EBAY} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-primary-foreground">
                <ShoppingBag className="h-4 w-4" /> Order
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BuyMusicSection() {
  const picks = songs.slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-14">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-gradient opacity-30 blur-3xl" aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Support the music</p>
            <h2 className="mt-2 text-6xl md:text-7xl">Buy <span className="text-brand-gradient">Wonder Music</span></h2>
            <p className="mt-4 text-muted-foreground">Every stream, download and purchase helps Stviez and the Wonder Music family keep creating. Get the songs, subscribe on YouTube and share with your people.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={AMAZON_MUSIC} target="_blank" rel="noreferrer" className="rounded-full bg-brand-gradient px-6 py-3 font-semibold text-primary-foreground glow-brand">Buy music</a>
              <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold hover:border-primary"><Youtube className="h-5 w-5" /> Subscribe</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {picks.map((song) => (
              <a key={song.id} href={watchUrl(song.id)} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-xl border border-border">
                <div className="aspect-[3/2] overflow-hidden bg-muted"><img src={song.poster ?? thumb(song.id)} alt={`${song.title} cover`} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" /></div>
                <p className="truncate p-3 font-display text-xl">{song.title}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
