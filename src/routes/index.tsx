import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSlider } from "@/components/site/HeroSlider";
import { SectionTitle } from "@/components/site/PageHero";
import { VideoGrid } from "@/components/site/VideoGrid";
import { BuyMusicSection, MerchSection, ServiceCards } from "@/components/site/Sections";
import { songs } from "@/lib/site-data";
import { seo } from "@/lib/seo";
import aboutWonder from "@/assets/about-wonder.jpeg.asset.json";
import founder from "@/assets/steven-osito.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => seo("Wonder Music – Next Level", "Wonder Services Limited: music promotion, artist management, events, fashion and more. Home of Wonder Music and Stviez Osito."),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSlider />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="About Wonder Services" title="Creativity meets professionalism." />
          <div className="space-y-4 text-muted-foreground">
            <p>At Wonder Services, we believe that strong ideas deserve thoughtful planning and professional execution. We work with individuals, artists, businesses and organisations to develop services that respond to their goals, audiences and practical needs.</p>
            <p>Our business model combines creative thinking with hands-on coordination. A successful music release requires more than uploading a track; it calls for planning, visibility, media engagement and consistent communication.</p>
            <p>Wonder Services began with a focus on music promotion and artist management, and has grown to include event management, stage and production support, garment design and branding, tours and travel coordination, and commercial cleaning.</p>
          </div>
          <Link to="/about" className="mt-8 inline-block rounded-full bg-brand-gradient px-6 py-3 font-semibold text-primary-foreground">More about us</Link>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-border glow-brand">
          <img src={aboutWonder.url} alt="Steven Osito and a collaborator in the recording studio" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="overflow-hidden rounded-3xl border border-border glow-brand">
            <img src={founder.url} alt="Wonder Services founder Steven Osito, known as Stviez" loading="lazy" className="aspect-[3/2] w-full object-cover" />
          </div>
          <div>
            <SectionTitle eyebrow="Our Founder" title="Steven Osito – Stviez" />
            <div className="space-y-4 text-muted-foreground">
              <p>Wonder Services was founded by Mr. Steven Osito, known professionally as Stviez, a Ugandan musician based in the United States. Stviez creates music in Luganda and Kiswahili that resonates with listeners in Uganda and the wider East African region.</p>
              <p>Through relationships with media personalities and media houses in Uganda, he has developed valuable insight into how artists and creative projects reach audiences — insight that shapes the company's approach to promotion and entertainment.</p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {[["Stage name", "Stviez"], ["Languages", "Luganda & Kiswahili"], ["YouTube", "Stviez Osito"], ["Role", "Founder"]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-border p-4"><dt className="text-xs uppercase tracking-widest text-primary">{k}</dt><dd className="mt-1 font-display text-2xl">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <SectionTitle eyebrow="What we do" title="Our Services" text="Connected creative and operational services under one company." />
        <ServiceCards />
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <SectionTitle eyebrow="Watch & Listen" title="Music Videos" text="Press play and enjoy the latest from Stviez and Wonder Music." />
          <VideoGrid items={songs.slice(0, 6)} />
          <Link to="/media" className="mt-10 inline-block rounded-full border border-border px-6 py-3 font-semibold hover:border-primary">See all videos</Link>
        </div>
      </section>

      <MerchSection />
      <BuyMusicSection />
    </>
  );
}
