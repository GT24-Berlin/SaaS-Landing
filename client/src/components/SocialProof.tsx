/**
 * Lumen Depth — Social Proof / Trust.
 * WICHTIG: Keine erfundenen Zitate, Zahlen oder Kundengesichter.
 * Stattdessen: faktische, aus Funktion/Modellrechnung ableitbare Trust-Kennzahlen,
 * echte Partner-Referenzleiste und klar gekennzeichnete O-Ton-Felder (nach Freigabe).
 */
import { PARTNER_LOGOS } from "@/lib/site";
import Placeholder from "./Placeholder";
import {
  ShieldCheck,
  Server,
  Lock,
  Gauge,
  CalendarClock,
  ListChecks,
  Quote,
} from "lucide-react";

// Faktische Kennzahlen – belegbar aus Funktionsumfang & Modellrechnung, nicht erfunden.
const TRUST_FACTS = [
  { icon: Gauge, value: "bis 90 %", label: "weniger Verwaltungsaufwand (Modellrechnung)" },
  { icon: ListChecks, value: "6 Status", label: "transparenter Fall-Lebenszyklus" },
  { icon: CalendarClock, value: "3 Kalender", label: "Google · Microsoft · Apple in Echtzeit" },
  { icon: Server, value: "EU-Hosting", label: "DSGVO-konform, Made in Germany" },
];

const SEALS = [
  { icon: ShieldCheck, label: "DSGVO-konform" },
  { icon: Server, label: "Hosting in der EU" },
  { icon: Lock, label: "Verschlüsselte Datenübertragung" },
];

export default function SocialProof() {
  return (
    <section id="stimmen" className="relative py-20 sm:py-28">
      <div className="container">
        {/* Header – asymmetric */}
        <div className="reveal grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B9AAA]">
              Vertrauen
            </span>
            <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
              Gebaut für die,<br className="hidden sm:block" /> die sich auf Fakten verlassen
            </h2>
          </div>
          <p className="max-w-xl text-white/70 lg:pb-1">
            Wir werben nicht mit erfundenen Zahlen. Was Sie hier sehen, lässt sich
            aus Funktionsumfang und transparenter Modellrechnung nachvollziehen –
            und aus echten Partnern, die bereits mit uns arbeiten.
          </p>
        </div>

        {/* Faktische Trust-Kennzahlen */}
        <div className="reveal mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4" data-reveal-delay="80">
          {TRUST_FACTS.map((k) => (
            <div key={k.label} className="glass rounded-2xl px-5 py-6">
              <k.icon className="h-6 w-6 text-[#F2A341]" />
              <p className="mt-4 font-display text-2xl font-700 text-white">{k.value}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/60 sm:text-sm">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Echte Partner-Referenzen */}
        <div className="reveal mt-16" data-reveal-delay="120">
          <div className="glass-strong rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-700 text-white">
                  Partner, die bereits mit Gutachtery24 arbeiten
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  Sachverständige, Kanzleien und Schaden-Spezialisten im Netzwerk.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/70">
                <Quote className="h-3.5 w-3.5 text-[#F2A341]" />
                O-Ton-Referenzen nach Freigabe
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-4">
              {PARTNER_LOGOS.map((logo) => (
                <div key={logo.name} className="flex items-center justify-center">
                  <img
                    src={logo.mono}
                    alt={logo.name}
                    className="max-h-9 w-auto object-contain opacity-80 transition-opacity duration-200 hover:opacity-100"
                    style={{ transform: `scale(${logo.scale ?? 1})` }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* O-Ton-Platzhalter – ehrlich gekennzeichnet, keine erfundenen Zitate */}
            <div className="mt-8 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <figure key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Quote className="h-6 w-6 text-[#F2A341]/60" />
                  <blockquote className="mt-3 text-sm leading-relaxed text-white/55">
                    <Placeholder
                      label={`[[O-TON_PARTNER_${i}]]`}
                      className="whitespace-normal text-xs font-normal"
                    />
                  </blockquote>
                  <figcaption className="mt-4 text-xs text-white/45">
                    <Placeholder label={`[[NAME / FUNKTION ${i}]]`} className="text-[11px]" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Seals */}
        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3">
          {SEALS.map((s) => (
            <span
              key={s.label}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/75"
            >
              <s.icon className="h-4 w-4 text-[#1B9AAA]" />
              {s.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
