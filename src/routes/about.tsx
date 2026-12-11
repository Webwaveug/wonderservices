import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { values } from "@/lib/site-data";
import { seo } from "@/lib/seo";
import founder from "@/assets/steven-osito.jpeg.asset.json";
import aboutWonder from "@/assets/about-wonder.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Wonder Services Limited is a music-led creative, multi-service company headquartered in Hawthorne, California."),
  component: About,
});

const steps = [
  ["Understand", "We listen to the client's needs, objectives, audience, preferred outcome and practical requirements."],
  ["Plan", "We agree on the scope, responsibilities, timelines and resources for the work."],
  ["Coordinate", "We bring together the people, schedules and activities the project needs."],
  ["Deliver", "We carry out the agreed work with clear communication along the way."],
  ["Review", "Where appropriate, we review the outcome with the client and identify follow-up actions."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Creativity meets professionalism." text="A creative services company built around the power of music, entertainment and professional service." />
      <div className="mx-auto max-w-7xl px-4 pt-16">
        <img src={aboutWonder.url} alt="Steven Osito and a collaborator at Mix Recording Studio" className="aspect-[3/2] w-full rounded-3xl border border-border object-cover" />
      </div>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <p>Wonder Services Limited is a creative, multi-service company headquartered in Hawthorne, California, USA. Founded from a strong passion for music and the creative industries, the company brings together entertainment, promotion, event support, fashion and commercial cleaning under one service platform.</p>
          <p>Music is at the heart of Wonder Services. The company draws on the founder's experience as a recording and performing artist, together with his understanding of audiences, media and entertainment networks, to support artists, businesses and event organisers.</p>
          <p>Wonder Services began with a focus on music promotion and artist management. As opportunities and client needs grew, the company expanded to include event management, stage and production support, garment design and branding, tours and travel coordination, and commercial cleaning.</p>
          <p>The Wonder Services name brings these activities together while allowing each specialist division to focus on its own area of service.</p>
        </div>
        <div className="grid gap-5">
          <div className="rounded-2xl border border-border bg-card p-8"><h2 className="text-4xl text-brand-gradient">Our Vision</h2><p className="mt-2 text-muted-foreground">To become a recognised and trusted creative services company, known for elevating talent, delivering memorable experiences and providing professional solutions to clients across markets.</p></div>
          <div className="rounded-2xl border border-border bg-card p-8"><h2 className="text-4xl text-brand-gradient">Our Mission</h2><p className="mt-2 text-muted-foreground">To deliver creative, reliable and high-quality services in music, artist management, promotion, events, fashion and commercial support, guided by professionalism and a commitment to exceeding client expectations.</p></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle eyebrow="What guides us" title="Core Values" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d]) => <div key={t} className="rounded-xl border border-border bg-card p-6"><h3 className="text-3xl">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>)}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <img src={founder.url} alt="Wonder Services founder Steven Osito, known as Stviez" loading="lazy" className="aspect-[3/2] w-full rounded-3xl border border-border object-cover" />
        <div>
          <SectionTitle eyebrow="Our Founder" title="Steven Osito (Stviez)" />
          <div className="space-y-4 text-muted-foreground">
            <p>Wonder Services was founded by Mr. Steven Osito, known professionally as Stviez, a Ugandan musician based in the United States. He performs and creates music in Luganda and Kiswahili, connecting with audiences through familiar languages and cultural expression.</p>
            <p>His music journey has given him an understanding of the creative process, artist identity, audience engagement, music promotion and the practical demands of the entertainment industry.</p>
            <p>The founder's creative work and the company's services share one purpose: to give talent, ideas and brands the support they need to be seen, heard and experienced.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle eyebrow="How we work" title="Our Approach" />
        <ol className="grid gap-4 md:grid-cols-5">
          {steps.map(([t, d], n) => <li key={t} className="rounded-xl border border-border bg-card p-6"><span className="font-display text-5xl text-brand-gradient">0{n + 1}</span><h3 className="mt-2 text-2xl">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></li>)}
        </ol>
      </section>
    </>
  );
}
