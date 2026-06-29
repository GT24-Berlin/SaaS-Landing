/**
 * Lumen Depth — Finaler CTA-Block. Kontrastreicher Navy→Teal-Verlauf,
 * seriöse Knappheit (begrenzte Partnerplätze pro Region).
 */
import { CTAButton, GhostButton } from "./CTAButton";
import { PORTAL_URL } from "@/lib/site";
import { MapPin } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-white/15 p-10 text-center sm:p-16">
          {/* Gradient backdrop */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(120deg, #0b2545 0%, #13315c 45%, #1b9aaa 120%)",
            }}
            aria-hidden
          />
          <div
            className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-[#F2A341]/30 blur-3xl"
            aria-hidden
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-[#FFC070]" />
            Begrenzte Partnerplätze pro Region
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-700 leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Sichern Sie sich Ihren Platz in Ihrer Region
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Damit die Auslastung planbar bleibt, vergeben wir Partnerplätze pro
            Gebiet bewusst begrenzt. Registrieren Sie sich jetzt unverbindlich und
            prüfen Sie die Verfügbarkeit in Ihrer Region.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTAButton size="lg">Jetzt Partner werden</CTAButton>
            <GhostButton size="lg" href={PORTAL_URL} external>
              Software-Vorschau ansehen
            </GhostButton>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Unverbindlich · keine Kreditkarte nötig
          </p>
        </div>
      </div>
    </section>
  );
}
