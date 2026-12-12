import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { articles, news, services, thumb, watchUrl } from "@/lib/site-data";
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
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">From the blog</p>
          <h2 className="mt-2 text-5xl md:text-6xl">Stories from our services</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {articles.map((a) => {
              const svc = services.find((x) => x.slug === a.slug);
              return (
                <article key={a.slug} className="overflow-hidden rounded-2xl border border-border bg-background">
                  {svc && <img src={svc.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />}
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-widest text-primary">{a.date}</p>
                    <h3 className="mt-1 text-3xl">{a.title}</h3>
                    <div className="mt-3 space-y-3 text-sm text-muted-foreground">{a.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
                    {svc && <Link to="/services/$slug" params={{ slug: svc.slug }} className="mt-5 inline-block text-sm font-semibold text-primary">Explore {svc.name} →</Link>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  ),
});
