import { Link } from "@tanstack/react-router";
import logo from "@/assets/wonder-music-logo.png";
import { navItems } from "./Header";
import { ADDRESS, EMAIL, SECONDARY_EMAIL, WEBSITE, WEBSITE_URL, WHATSAPP_NUMBER, WHATSAPP_URL, YOUTUBE_CHANNEL } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="h-1 bg-brand-gradient" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <img src={logo} alt="Wonder Music logo" className="h-20 w-auto" loading="lazy" />
          <p className="mt-4 text-sm text-muted-foreground">Creativity. Professionalism. Excellence. A music-led creative services company.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {navItems.map((n) => <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-primary">{n.label}</Link>)}
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="font-display text-xl text-foreground">Head Office</p>
          <p>{ADDRESS}</p>
          <a href={`mailto:${EMAIL}`} className="block hover:text-primary">{EMAIL}</a>
          <a href={`mailto:${SECONDARY_EMAIL}`} className="block hover:text-primary">{SECONDARY_EMAIL}</a>
          <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-primary">{WEBSITE}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-primary">WhatsApp: {WHATSAPP_NUMBER}</a>
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="block hover:text-primary">YouTube: Stviez Osito</a>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Wonder Services Limited. All rights reserved.</p>
    </footer>
  );
}
