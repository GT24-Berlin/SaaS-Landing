/**
 * Lumen Depth — Preis-/Angebots-Teaser. Drei Tiers (Vorschau), CTA zum Portal,
 * risikominimierender Zusatz.
 */
import CTAButton from "./CTAButton";
import { cn } from "@/lib/utils";
import { Check, ShieldCheck } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    desc: "Für Einzel-Gutachter und kleine Büros, die digital starten.",
    features: [
      "Geschützter Fallbereich & Case-Management",
      "Einzel-Kalender-Sync",
      "Automatische Erinnerungen",
      "E-Mail-Support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    desc: "Für wachsende Büros und Kanzleien mit mehreren Bearbeitern.",
    features: [
      "Alles aus Starter",
      "Dreifach-Kalender-Sync",
      "KI-Telefon-Agent",
      "Live-Dashboard & Analytics",
      "Priorisierter Support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    desc: "Für Betriebe mit hohem Fallvolumen und individuellen Abläufen.",
    features: [
      "Alles aus Professional",
      "Mehrere Standorte & Teams",
      "Individuelle Integrationen",
      "Persönlicher Ansprechpartner",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="preise" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B9AAA]">
            Angebot
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Abgestimmt auf Ihr Fallvolumen
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Preise auf Anfrage, passend zu Ihrer Größe und Region. Unverbindlich
            anfragen – keine Kreditkarte nötig.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <div
              key={t.name}
              className={cn(
                "reveal relative flex flex-col rounded-3xl p-7",
                t.highlighted
                  ? "glass-strong ring-1 ring-[#F2A341]/40"
                  : "glass",
              )}
              data-reveal-delay={i * 80}
            >
              {t.highlighted && (
                <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-[#F2A341] to-[#f08b1d] px-3 py-1 text-xs font-semibold text-[#1a1205]">
                  Beliebt
                </span>
              )}
              <h3 className="font-display text-xl font-700 text-white">{t.name}</h3>
              <p className="mt-2 text-sm text-white/65">{t.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-3xl font-800 text-white">Auf Anfrage</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/80">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        t.highlighted
                          ? "bg-[#F2A341]/25 text-[#F2A341]"
                          : "bg-[#1B9AAA]/25 text-[#41C2D1]",
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                {t.highlighted ? (
                  <CTAButton className="w-full" size="md">
                    Angebot anfragen
                  </CTAButton>
                ) : (
                  <a
                    href="https://portal.gutachtery24.de/?utm_source=landingpage&utm_medium=cta&utm_campaign=partner"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-full border border-white/20 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Angebot anfragen
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 flex items-center justify-center gap-2 text-center text-sm text-white/60">
          <ShieldCheck className="h-4 w-4 text-[#1B9AAA]" />
          Unverbindliche Anfrage · keine Kreditkarte nötig · jederzeit kündbar
        </p>
      </div>
    </section>
  );
}
