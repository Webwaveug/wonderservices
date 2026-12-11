import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { VideoGrid } from "@/components/site/VideoGrid";
import { songs } from "@/lib/site-data";
import { seo } from "@/lib/seo";
import founder from "@/assets/steven-osito.jpeg.asset.json";

export const Route = createFileRoute("/artists")({
  head: () => seo("Our Artists", "Meet Stviez Osito and the Wonder Music family of artists."),
  component: Artists,
});

const collaborators = ["Didi", "Amara", "Adhima"];

function Artists() {
  return (
    <>
      <PageHero eyebrow="Our Artists" title="The Wonder Music family." text="Elevating artists, amplifying talent and bringing music to life." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <img src={founder.url} alt="Stviez Osito in the recording studio" loading="lazy" className="aspect-[3/2] w-full rounded-3xl border border-border object-cover" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Lead Artist & Founder</p>
          <h2 className="mt-2 text-7xl text-brand-gradient">Stviez Osito</h2>
          <p className="mt-4 text-muted-foreground">A Ugandan musician based in the United States, Stviez creates music in Luganda and Kiswahili that communicates emotion and meaning, resonating with audiences in Uganda and across East Africa.</p>
          <h3 className="mt-8 text-3xl">Featured collaborators</h3>
          <div className="mt-3 flex flex-wrap gap-2">{collaborators.map((c) => <span key={c} className="rounded-full border border-border px-4 py-1.5">{c}</span>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle eyebrow="Discography" title="Songs by Stviez" />
        <VideoGrid items={songs} />
      </section>
    </>
  );
}
