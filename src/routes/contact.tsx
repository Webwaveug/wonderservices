import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Globe, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ADDRESS, EMAIL, SECONDARY_EMAIL, WEBSITE, WEBSITE_URL, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site-data";
import { seo } from "@/lib/seo";
import { contactEnquirySchema, prepareContactEmail } from "@/lib/contact-enquiry";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Get in touch with Wonder Services Limited in Hawthorne, California."),
  component: Contact,
});

function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", service: "Music Promotion", message: "" });
  const [error, setError] = useState("");
  const [preparedEmail, setPreparedEmail] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setPreparedEmail("");
    const result = contactEnquirySchema.safeParse(f);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    const emailUrl = prepareContactEmail(result.data);
    setPreparedEmail(emailUrl);
    window.location.href = emailUrl;
  };
  const input = "w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:border-primary";
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's move your idea forward." text="Tell us about your release, event, garment order or service need." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4">
          {[
            { Icon: MapPin, title: "Head Office", value: ADDRESS, href: undefined },
            { Icon: Mail, title: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            { Icon: Mail, title: "Second Email", value: SECONDARY_EMAIL, href: `mailto:${SECONDARY_EMAIL}` },
            { Icon: MessageCircle, title: "WhatsApp", value: WHATSAPP_NUMBER, href: WHATSAPP_URL },
            { Icon: Globe, title: "Website", value: WEBSITE, href: WEBSITE_URL },
          ].map(({ Icon, title, value, href }) => {
            return <div key={title} className="flex gap-4 rounded-xl border border-border bg-card p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-gradient text-primary-foreground"><Icon className="h-5 w-5" /></span><div className="min-w-0"><p className="font-display text-xl">{title}</p>{href ? <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer" className="break-words text-sm text-muted-foreground hover:text-primary">{value}</a> : <p className="break-words text-sm text-muted-foreground">{value}</p>}</div></div>;
          })}
        </div>
        <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-border bg-card p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">Name<input required maxLength={100} autoComplete="name" className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
            <label className="grid gap-1 text-sm">Email<input required type="email" maxLength={255} autoComplete="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
          </div>
          <label className="grid gap-1 text-sm">Phone Number<input required type="tel" maxLength={30} autoComplete="tel" className={input} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
          <label className="grid gap-1 text-sm">Service
            <select className={input} value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>
              {["Music Promotion", "Artist Management", "Events Management", "Stage Management", "Tours & Travel", "Commercial Cleaning", "Garment Design & Branding", "Product Promotion", "Buy Music"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm">Message<textarea required maxLength={2000} rows={6} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
          {error && <p role="alert" className="text-sm text-primary">{error}</p>}
          <p className="break-words text-sm text-muted-foreground">This form prepares an email to {SECONDARY_EMAIL}. Send it from your email app to complete your enquiry.</p>
          <button className="rounded-full bg-brand-gradient px-6 py-3 font-semibold text-primary-foreground glow-brand">Prepare enquiry email</button>
          {preparedEmail && <p role="status" className="text-sm text-muted-foreground">Your enquiry is prepared, not sent. If your email app did not open, <a href={preparedEmail} className="text-primary underline">open the prepared email</a>, or email {SECONDARY_EMAIL} directly.</p>}
        </form>
      </section>
    </>
  );
}
