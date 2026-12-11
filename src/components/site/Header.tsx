import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/wonder-music-logo.png.asset.json";
import { divisions, services } from "@/lib/site-data";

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

function DropdownLinks({ parent, onClick }: { parent: "/divisions" | "/services"; onClick?: () => void }) {
  const items = parent === "/divisions" ? divisions : services;
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.slug}
          to={parent === "/divisions" ? "/divisions/$slug" : "/services/$slug"}
          params={{ slug: item.slug }}
          onClick={onClick}
          className="group/drop flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover/drop:translate-x-0 group-hover/drop:opacity-100" />
          {item.name}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="h-0.5 bg-brand-gradient" />
      <div className="mx-auto grid h-20 max-w-[1500px] grid-cols-[1fr_auto] items-center gap-3 px-4 lg:grid-cols-[auto_1fr_auto]">
        <Link to="/" className="flex shrink-0 items-center gap-2 justify-self-start" aria-label="Wonder Services home">
          <img src={logo.url} alt="Wonder Music logo" className="h-12 w-auto" />
          <span className="hidden font-display text-lg uppercase leading-none tracking-wider xl:block">
            Wonder<br /><span className="text-xs text-muted-foreground">Services Limited</span>
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-0 lg:flex" aria-label="Main">
          {navItems.map((item) => {
            const hasDropdown = item.to === "/divisions" || item.to === "/services";
            return (
              <div key={item.to} className="group/nav relative">
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  className="flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-3 text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary xl:px-2.5 xl:text-xs"
                >
                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-primary opacity-0 transition-all group-hover/nav:translate-x-0 group-hover/nav:opacity-100" />
                  {item.label}
                  {hasDropdown && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover/nav:rotate-180" />}
                </Link>
                {hasDropdown && (
                  <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 rounded-xl border border-border bg-popover p-2 opacity-0 shadow-2xl transition-all group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100">
                    <DropdownLinks parent={item.to} />
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <Link to="/booking" className="hidden items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-primary-foreground glow-brand lg:inline-flex">
          Booking <ArrowRight className="h-4 w-4" />
        </Link>
        <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border px-4 pb-5 lg:hidden" aria-label="Mobile">
          {navItems.map((item) => {
            const hasDropdown = item.to === "/divisions" || item.to === "/services";
            const expanded = mobileGroup === item.to;
            return (
              <div key={item.to} className="border-b border-border">
                <div className="flex items-center">
                  <Link to={item.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className="group flex flex-1 items-center gap-2 py-3 font-display text-xl uppercase tracking-wide data-[status=active]:text-primary">
                    <ArrowRight className="h-4 w-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.label}
                  </Link>
                  {hasDropdown && (
                    <button onClick={() => setMobileGroup(expanded ? null : item.to)} className="p-3" aria-label={`${expanded ? "Hide" : "Show"} ${item.label}`} aria-expanded={expanded}>
                      <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {hasDropdown && expanded && <div className="mb-3 rounded-xl bg-card p-2"><DropdownLinks parent={item.to} onClick={() => setOpen(false)} /></div>}
              </div>
            );
          })}
          <Link to="/booking" onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-primary-foreground">
            Booking <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
