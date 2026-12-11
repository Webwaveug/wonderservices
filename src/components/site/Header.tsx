import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/wonder-music-logo.png.asset.json";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/divisions", label: "Our Divisions" },
  { to: "/services", label: "Our Services" },
  { to: "/artists", label: "Our Artists" },
  { to: "/media", label: "Media" },
  { to: "/news", label: "News & Updates" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="h-0.5 bg-brand-gradient" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Wonder Services home">
          <img src={logo.url} alt="Wonder Music logo" className="h-11 w-auto" />
          <span className="hidden font-display text-xl leading-none tracking-wider sm:block">
            Wonder<br /><span className="text-sm text-muted-foreground">Services Limited</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="rounded-md p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border px-4 pb-4 xl:hidden" aria-label="Mobile">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="block border-b border-border py-3 font-display text-xl tracking-wide data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
