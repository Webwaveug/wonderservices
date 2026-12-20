import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { VideoGrid } from "@/components/site/VideoGrid";
import { songs } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/media")({
  head: () => seo("Media", "Watch official music videos and explore photos and artwork from Stviez Osito and Wonder Music."),
  component: () => (
    <>
      <PageHero eyebrow="Media" title="Watch. Listen. Repeat." text="Official music videos from Wonder Music. Tap any video to play it right here." />
      <section className="mx-auto max-w-7xl px-4 py-20"><VideoGrid items={songs} /></section>
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <SectionTitle
            eyebrow="Gallery"
            title="Moments & artwork."
            text="Studio sessions, special appearances and official artwork from Stviez Osito and Wonder Music."
          />
          <PhotoGallery />
        </div>
      </section>
    </>
  ),
});
