import { useState } from "react";
import { Play } from "lucide-react";
import { type Song, thumb } from "@/lib/site-data";

export function VideoGrid({ items }: { items: Song[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <article key={s.id} className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="relative aspect-video bg-muted">
            {playing === s.id ? (
              <iframe className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1`}
                title={`${s.title} – ${s.artist}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : (
              <button onClick={() => setPlaying(s.id)} className="group absolute inset-0" aria-label={`Play ${s.title}`}>
                <img src={thumb(s.id)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-background/30">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-gradient text-primary-foreground glow-brand transition-transform group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </span>
              </button>
            )}
          </div>
          <div className="p-4">
            <p className="text-xs uppercase tracking-widest text-primary">{s.tag}</p>
            <h3 className="mt-1 text-2xl">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.artist}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
