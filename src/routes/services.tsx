import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCards } from "@/components/site/Sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => seo("Our Services", "Music promotion, artist management, events, stage and production, fashion, tours and travel, and commercial cleaning."),
  component: () => (
    <>
      <PageHero eyebrow="Our Services" title="Everything your project needs." text="From release campaigns to stage production, branded garments, travel and clean venues — scoped around your goals." />
      <section className="mx-auto max-w-7xl px-4 py-20"><ServiceCards /></section>
    </>
  ),
});
