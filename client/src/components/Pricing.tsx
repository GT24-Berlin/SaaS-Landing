/**
 * Lumen Depth — Preis-Teaser mit ECHTEN Paketen (GT24 Partner).
 * Konkrete Preise aus der verbindlichen Preistabelle. CTAs führen in die
 * Buchungsstrecke (/buchung) mit vorausgewähltem Paket. GT24 Voice wird als
 * dezenter Cross-Sell-Hinweis verlinkt, Details in der Buchung.
 */
import { CTAButton } from "./CTAButton";
import { PARTNER_PLANS, BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Check, ShieldCheck, Phone } from "lucide-react";

export default function Pricing() {
  return (
    <section id="preise" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B9AAA]">
            Pakete &amp; Preise
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            GT24 Partner – transparent abgestuft
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Monatliche Grundgebühr plus faire Vergütung je Auftrag. Skaliert mit
            Ihrem Fallvolumen – jederzeit kündbar, keine versteckten Kosten.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PARTNER_PLANS.map((t, i) => (
            <div
              key={t.id}
              className={cn(
                "reveal relative flex flex-col rounded-3xl p-7",
                t.recommended ? "glass-strong ring-1 ring-[#F2A341]/40" : "glass",
              )}
              data-reveal-delay={i * 80}
            >
              {t.recommended && (
                <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-[#F2A341] to-[#f08b1d] px-3 py-1 text-xs font-semibold text-[#1a1205]">
                  Empfehlung
                </span>
              )}
              <h3 className="font-display text-xl font-700 text-white">{t.name}</h3>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-800 text-white">
                  {t.monthly} €
                </span>
                <span className="text-sm text-white/55">/ Monat</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#41C2D1]">
                {t.variableLabel}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/80">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        t.recommended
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
                <CTAButton
                  href={`${BOOKING_URL}?produkt=partner&paket=${t.id}`}
                  className="w-full"
                  size="md"
                  withArrow={false}
                >
                  {t.name.replace("GT24 Partner ", "")} wählen
                </CTAButton>
              </div>
            </div>
          ))}
        </div>

        {/* Voice cross-sell */}
        <div className="reveal mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-xl sm:flex-row">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B9AAA]/20 text-[#41C2D1]">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display font-700 text-white">
                GT24 Voice – KI-Telefon-Agent ab 219 €/Monat
              </p>
              <p className="text-sm text-white/65">
                Erreichbar im Termin, qualifiziert vor und bucht im Call. Einzeln
                oder ergänzend buchbar.
              </p>
            </div>
          </div>
          <a
            href={`${BOOKING_URL}?produkt=voice`}
            className="shrink-0 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/12"
          >
            GT24 Voice ansehen
          </a>
        </div>

        <p className="reveal mt-8 flex items-center justify-center gap-2 text-center text-sm text-white/60">
          <ShieldCheck className="h-4 w-4 text-[#1B9AAA]" />
          Für Verkehrsrechtsanwälte gelten berufsrechtskonforme Paketvarianten ·
          jederzeit kündbar
        </p>
      </div>
    </section>
  );
}
