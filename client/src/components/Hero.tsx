/**
 * Lumen Depth — Hero / Attention. Asymmetric text-left / visual-right.
 * Value prop in 6–9 words. Primary CTA → portal; secondary anchor scroll.
 */
import { ASSETS } from "@/lib/site";
import CTAButton from "./CTAButton";
import Placeholder from "./Placeholder";
import { ShieldCheck, MapPin, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
      <div className="container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="reveal max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[#F2A341]" />
            Die Partnerplattform für die Unfall-Schadenabwicklung
          </div>

          <h1 className="font-display text-4xl font-700 leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Mehr Fälle.<br />
            Weniger Verwaltung.<br />
            <span className="text-gradient">Ein System.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Gutachtery24 bringt Kfz-Sachverständigen, Verkehrsrechtsanwälten und
            Werkstätten vorqualifizierte, abschlussreife Fälle – und das digitale
            Case-Management gleich dazu. Sie sehen jeden Fall auf einen Blick,
            ohne Excel und ohne Telefonketten.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CTAButton size="lg">Kostenlos Partner werden</CTAButton>
            <a
              href="#funktionen"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-200 hover:bg-white/10"
            >
              Funktionen ansehen
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/65">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#1B9AAA]" />
              DSGVO-konform
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#1B9AAA]" />
              Hosting in der EU · Made in Germany
            </span>
            <span className="flex items-center gap-2">
              <Placeholder label="[[ANZAHL_PARTNER]]" />
              aktive Partner
            </span>
          </div>

          {/* Partner logos placeholder */}
          <div className="mt-6">
            <p className="mb-2 text-xs uppercase tracking-wider text-white/40">Partner-Logos einfügen</p>
            <div className="flex flex-wrap items-center gap-3 opacity-80">
              {["[[PARTNERLOGO_1]]", "[[PARTNERLOGO_2]]", "[[PARTNERLOGO_3]]", "[[PARTNERLOGO_4]]"].map(
                (p) => (
                  <div
                    key={p}
                    className="flex h-9 items-center rounded-md border border-dashed border-white/20 bg-white/5 px-3 text-[11px] font-medium text-white/50"
                  >
                    {p}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="reveal relative" data-reveal-delay="120">
          <div className="absolute -inset-6 rounded-[2rem] bg-[#1B9AAA]/20 blur-3xl" aria-hidden />
          <div className="glass-strong relative overflow-hidden rounded-[1.75rem] p-2">
            <img
              src={ASSETS.hero}
              alt="Visualisierung des Gutachtery24 Partner-Dashboards mit schwebenden Glas-Panels"
              className="w-full rounded-[1.4rem]"
              width={1088}
              height={816}
              fetchPriority="high"
            />
          </div>

          {/* Floating stat cards */}
          <div className="glass absolute -left-4 bottom-8 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="text-xs text-white/60">Aufwand je Fall</p>
            <p className="mt-1 font-display text-lg font-700 text-white">≈ 25 Min <span className="text-xs font-normal text-white/50">statt 125</span></p>
          </div>
          <div className="glass absolute -right-3 top-10 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="text-xs text-white/60">Weniger Aufwand</p>
            <p className="mt-1 font-display text-lg font-700 text-[#F2A341]">bis zu 90 %</p>
          </div>
        </div>
      </div>
    </section>
  );
}
