import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Globe } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ADDRESS, EMAIL } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Get in touch with Wonder Services Limited in Hawthorne, California."),
  component: Contact,
});

function Contact() {
  const [f, setF] = useState({ name: "", email: "", service: "Music Promotion", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\nService: ${f.service}\n\n${f.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: " + f.service)}&body=${encodeURIComponent(body)}`;
  };
  const input = "w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:border-primary";
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's move your idea forward." text="Tell us about your release, event, garment order or service need." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4">
          {[[MapPin, "Head Office", ADDRESS], [Mail, "Email", EMAIL], [Globe, "Website", "www.wonderservices.co"]].map(([Icon, t, v]) => {
            const I = Icon as typeof Mail;
            return <div key={t as string} className="flex gap-4 rounded-xl border border-border bg-card p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-gradient text-primary-foreground"><I className="h-5 w-5" /></span><div className="min-w-0"><p className="font-display text-xl">{t as string}</p><p className="break-words text-sm text-muted-foreground">{v as string}</p></div></div>;
          })}
        </div>
        <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-border bg-card p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">Name<input required className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
            <label className="grid gap-1 text-sm">Email<input required type="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
          </div>
          <label className="grid gap-1 text-sm">Service
            <select className={input} value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>
              {["Music Promotion", "Artist Management", "Events Management", "Stage Management", "Tours & Travel", "Commercial Cleaning", "Garment Design & Branding", "Product Promotion", "Buy Music"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm">Message<textarea required rows={6} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
          <button className="rounded-full bg-brand-gradient px-6 py-3 font-semibold text-primary-foreground glow-brand">Send message</button>
        </form>
      </section>
    </>
  );
}
