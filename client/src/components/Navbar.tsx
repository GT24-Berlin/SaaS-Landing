/**
 * Lumen Depth — sticky glass navbar. Transparent over hero, frosted on scroll.
 */
import { useEffect, useState } from "react";
import { ASSETS, PORTAL_URL } from "@/lib/site";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Probleme", href: "#probleme" },
  { label: "Lösung", href: "#loesung" },
  { label: "Einsparung", href: "#einsparung" },
  { label: "Funktionen", href: "#funktionen" },
  { label: "Stimmen", href: "#stimmen" },
  { label: "Preise", href: "#preise" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#0b2545]/70 backdrop-blur-xl py-3"
          : "bg-transparent py-5",
      )}
    >
      <nav className="container flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Gutachtery24 Startseite">
          <img src={ASSETS.logo} alt="Gutachtery24 Logo" className="h-9 w-9" width={36} height={36} />
          <span className="font-display text-lg font-700 tracking-tight text-white">
            Gutachtery<span className="text-[#1B9AAA]">24</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Login
          </a>
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow rounded-full px-5 py-2.5 text-sm font-semibold font-display"
          >
            Partner werden
          </a>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "container overflow-hidden transition-all duration-300 lg:hidden",
          open ? "mt-3 max-h-[480px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="glass rounded-2xl p-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow mt-3 block rounded-full px-5 py-3 text-center text-sm font-semibold font-display"
          >
            Jetzt Partner werden
          </a>
        </div>
      </div>
    </header>
  );
}
