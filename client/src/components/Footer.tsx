/**
 * Lumen Depth — Footer. Kontakt, rechtliche Links, Social, Partnerlogos, Sprachumschalter.
 */
import { ASSETS, PORTAL_URL } from "@/lib/site";
import Placeholder from "./Placeholder";
import { Mail, Phone, Linkedin, Instagram, Globe } from "lucide-react";
import { toast } from "sonner";

const placeholderToast = (label: string) => () =>
  toast(`${label}: Platzhalter-Link – bitte mit echtem Ziel verknüpfen.`);

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-10">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <img src={ASSETS.logo} alt="Gutachtery24 Logo" className="h-9 w-9" width={36} height={36} />
              <span className="font-display text-lg font-700 tracking-tight text-white">
                Gutachtery<span className="text-[#1B9AAA]">24</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Die Partnerplattform für die Unfall-Schadenabwicklung – für Gutachter,
              Verkehrsrechtsanwälte und Werkstätten.
            </p>
            <div className="mt-5 flex gap-3">
              <button onClick={placeholderToast("LinkedIn")} aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <Linkedin className="h-4 w-4" />
              </button>
              <button onClick={placeholderToast("Instagram")} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <Instagram className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Plattform */}
          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white/50">
              Plattform
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><a href="#funktionen" className="transition-colors hover:text-white">Funktionen</a></li>
              <li><a href="#loesung" className="transition-colors hover:text-white">So funktioniert's</a></li>
              <li><a href="#einsparung" className="transition-colors hover:text-white">Einsparpotenzial</a></li>
              <li><a href="#preise" className="transition-colors hover:text-white">Preise</a></li>
              <li><a href="#faq" className="transition-colors hover:text-white">FAQ</a></li>
              <li>
                <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  Partner-Login
                </a>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white/50">
              Kontakt
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#1B9AAA]" /> <Placeholder label="[[E-MAIL]]" />
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#1B9AAA]" /> <Placeholder label="[[TELEFON]]" />
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#1B9AAA]">@</span> <Placeholder label="[[ADRESSE / FIRMA]]" className="whitespace-normal" />
              </li>
            </ul>
          </div>

          {/* Rechtliches */}
          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white/50">
              Rechtliches
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><button onClick={placeholderToast("Impressum")} className="transition-colors hover:text-white">Impressum</button></li>
              <li><button onClick={placeholderToast("Datenschutz")} className="transition-colors hover:text-white">Datenschutz</button></li>
              <li><button onClick={placeholderToast("AGB")} className="transition-colors hover:text-white">AGB</button></li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/60">
              <Globe className="h-3.5 w-3.5" />
              <button onClick={placeholderToast("Sprache")} className="hover:text-white">DE</button>
              <span className="text-white/25">|</span>
              <button onClick={placeholderToast("Sprache")} className="hover:text-white">EN</button>
            </div>
          </div>
        </div>

        {/* Partner logos repeated */}
        <div className="mt-12 flex flex-wrap items-center gap-3 opacity-70">
          <span className="text-xs uppercase tracking-wider text-white/40">Unsere Partner</span>
          {["[[PARTNERLOGO_1]]", "[[PARTNERLOGO_2]]", "[[PARTNERLOGO_3]]", "[[PARTNERLOGO_4]]"].map((p) => (
            <div key={p} className="flex h-8 items-center rounded-md border border-dashed border-white/20 bg-white/5 px-3 text-[10px] font-medium text-white/45">
              {p}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Gutachtery24. Alle Rechte vorbehalten.</p>
          <p>DSGVO-konform · Hosting in der EU · Made in Germany</p>
        </div>
      </div>
    </footer>
  );
}
