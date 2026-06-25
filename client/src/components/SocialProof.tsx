/**
 * Lumen Depth — Social Proof / Trust. Testimonial-Slider (Platzhalter-Zitate),
 * KPI-Leiste (Platzhalter, NICHT erfinden) und Vertrauenssiegel.
 */
import { useState } from "react";
import { ASSETS } from "@/lib/site";
import Placeholder from "./Placeholder";
import { Quote, ChevronLeft, ChevronRight, ShieldCheck, Server, Lock } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "[[TESTIMONIAL_1]]",
    name: "[[NAME_1]]",
    role: "[[BÜRO / KANZLEI 1]]",
    avatar: ASSETS.avatar1,
  },
  {
    quote: "[[TESTIMONIAL_2]]",
    name: "[[NAME_2]]",
    role: "[[BÜRO / KANZLEI 2]]",
    avatar: ASSETS.avatar2,
  },
  {
    quote: "[[TESTIMONIAL_3]]",
    name: "[[NAME_3]]",
    role: "[[BÜRO / KANZLEI 3]]",
    avatar: ASSETS.avatar3,
  },
];

const KPIS = [
  { value: "[[KPI_1]]", label: "Bearbeitete Fälle" },
  { value: "[[KPI_2]]", label: "Aktive Partner" },
  { value: "[[KPI_3]]", label: "Ø Reaktionszeit" },
  { value: "[[KPI_4]]", label: "Partner-Zufriedenheit" },
];

const SEALS = [
  { icon: ShieldCheck, label: "DSGVO-konform" },
  { icon: Server, label: "Hosting in der EU" },
  { icon: Lock, label: "Verschlüsselte Datenübertragung" },
];

export default function SocialProof() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);
  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="stimmen" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B9AAA]">
            Vertrauen
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Was Partner berichten
          </h2>
        </div>

        {/* Testimonial slider */}
        <div className="reveal mx-auto mt-12 max-w-3xl">
          <div className="glass-strong relative rounded-3xl p-8 sm:p-12">
            <Quote className="h-10 w-10 text-[#F2A341]/70" />
            <p className="mt-5 font-display text-xl leading-relaxed text-white/90 sm:text-2xl">
              <Placeholder label={t.quote} className="text-base sm:text-lg font-normal whitespace-normal" />
            </p>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={`Portrait von ${t.name}`}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20"
                  width={48}
                  height={48}
                  loading="lazy"
                />
                <div className="space-y-1">
                  <p className="font-display font-600 text-white"><Placeholder label={t.name} /></p>
                  <p className="text-sm text-white/60"><Placeholder label={t.role} className="text-xs" /></p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  aria-label="Vorheriges Zitat"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  aria-label="Nächstes Zitat"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Zitat ${i + 1} anzeigen`}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === active ? "w-6 bg-[#F2A341]" : "w-2 bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* KPI bar */}
        <div className="reveal mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {KPIS.map((k) => (
            <div key={k.label} className="glass rounded-2xl px-4 py-6 text-center">
              <p className="font-display"><Placeholder label={k.value} /></p>
              <p className="mt-2 text-xs text-white/60 sm:text-sm">{k.label}</p>
            </div>
          ))}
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
