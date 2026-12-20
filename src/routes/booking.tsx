import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EMAIL, SECONDARY_EMAIL, services } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/booking")({
  head: () => seo("Booking", "Request a booking with Wonder Services for music, artists, events, stage production, travel, cleaning, garments or promotion."),
  component: Booking,
});

const initialForm = { name: "", email: "", phone: "", service: "Music Promotion", date: "", location: "", details: "" };

function Booking() {
  const [form, setForm] = useState(initialForm);
  const [prepared, setPrepared] = useState(false);
  const input = "w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:border-primary";
  const update = (key: keyof typeof initialForm, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const body = `Booking request\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nPreferred date: ${form.date || "Flexible"}\nLocation: ${form.location}\n\nProject details:\n${form.details}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Booking request: " + form.service)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  };

  return (
    <>
      <PageHero eyebrow="Booking" title="Let's make it happen." text="Tell us what you are planning and our team will help shape the right service for your release, event or project." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <aside className="h-fit rounded-3xl border border-border bg-card p-8">
          <CalendarDays className="h-10 w-10 text-primary" />
          <h2 className="mt-5 text-4xl">Plan with Wonder</h2>
          <p className="mt-3 text-muted-foreground">Share as much as you can. We will use your details to understand the scope and continue the conversation by email.</p>
          <ul className="mt-7 space-y-4 text-sm">
            {["Choose the service you need", "Share your preferred date and location", "Tell us about your audience and goals"].map((item) => (
              <li key={item} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-brand-gradient text-primary-foreground"><Check className="h-4 w-4" /></span>{item}</li>
            ))}
          </ul>
          <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">Prefer email? Write to <a className="text-primary hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a className="break-words text-primary hover:underline" href={`mailto:${SECONDARY_EMAIL}`}>{SECONDARY_EMAIL}</a>.</p>
        </aside>

        <form onSubmit={submit} className="grid gap-5 rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">Full name<input required autoComplete="name" className={input} value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
            <label className="grid gap-2 text-sm font-semibold">Email address<input required type="email" autoComplete="email" className={input} value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">Phone number<input type="tel" autoComplete="tel" className={input} value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
            <label className="grid gap-2 text-sm font-semibold">Service
              <select className={input} value={form.service} onChange={(event) => update("service", event.target.value)}>
                {services.map((service) => <option key={service.slug}>{service.name}</option>)}
              </select>
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">Preferred date<input type="date" className={input} value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
            <label className="grid gap-2 text-sm font-semibold">Event or project location<input required className={input} value={form.location} onChange={(event) => update("location", event.target.value)} /></label>
          </div>
          <label className="grid gap-2 text-sm font-semibold">Project details<textarea required rows={7} placeholder="Tell us about your plans, audience, timing and what you would like us to handle." className={input} value={form.details} onChange={(event) => update("details", event.target.value)} /></label>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-bold text-primary-foreground glow-brand">
            Prepare booking email <ArrowRight className="h-4 w-4" />
          </button>
          {prepared && <p role="status" className="text-center text-sm text-muted-foreground">Your email app should now be open. Send the prepared message to complete your request.</p>}
        </form>
      </section>
    </>
  );
}
