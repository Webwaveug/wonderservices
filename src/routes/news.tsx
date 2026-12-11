import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { news, thumb, watchUrl } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/news")({
  head: () => seo("News & Updates", "The latest releases and updates from Wonder Music and Wonder Services."),
  component: () => (
    <>
      <PageHero eyebrow="News & Updates" title="What's new at Wonder." text="Releases, collaborations and announcements from the Wonder Music family." />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:grid-cols-2">
        {news.map((n) => (
          <article key={n.title} className="grid overflow-hidden [&>img]:origin-center rounded-2xl border border-border bg-card sm:grid-cols-[180px_minmax(0,1fr)]">
            <img src={thumb(n.id)} alt="" loading="lazy" className="aspect-square h-full w-full scale-[1.34] object-cover" />
            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-primary">{n.date}</p>
              <h2 className="mt-1 text-3xl">{n.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{n.text}</p>
              <a href={watchUrl(n.id)} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-primary">Watch on YouTube →</a>
            </div>
          </article>
        ))}
      </section>
    </>
  ),
});
