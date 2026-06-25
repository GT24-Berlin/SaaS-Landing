/**
 * Lumen Depth — Feature-Deep-Dive. Zick-Zack-Layout, Mockups in Glass-Frames.
 */
import { ASSETS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ListChecks, CalendarCheck, MessagesSquare, Check } from "lucide-react";

const FEATURES = [
  {
    eyebrow: "Fall-Übersicht",
    icon: ListChecks,
    title: "Jeder Fall auf einen Blick",
    text: "Der operative Überblick zeigt neue Zuweisungen, aktive Fälle und die Statusverteilung (Pending, Accepted, Released, Expired) in einer Ansicht. Annehmen, bearbeiten, abschließen – ohne Excel, ohne Suchen.",
    points: [
      "Live-Statusverteilung: Pending · Accepted · Released · Expired",
      "Alle Unterlagen im geschützten Fallbereich",
      "Getrennte Lanes für Gutachter und Anwalt",
    ],
    image: ASSETS.mockupCases,
    alt: "Mockup der Fall-Liste im Partner-Dashboard",
    reverse: false,
  },
  {
    eyebrow: "Kalender-Sync",
    icon: CalendarCheck,
    title: "Termine, die sich selbst koordinieren",
    text: "Verbinden Sie Google, Microsoft und Apple einmalig – danach laufen Termine automatisch synchron. Kunden buchen freie Slots selbst, Doppelbuchungen gehören der Vergangenheit an.",
    points: [
      "Dreifach-Sync ohne manuelles Übertragen",
      "Self-Service-Terminbuchung für Kunden",
      "Automatische Erinnerungen vor jedem Termin",
    ],
    image: ASSETS.mockupCalendar,
    alt: "Mockup der Kalender-Sync-Ansicht im Partner-Dashboard",
    reverse: true,
  },
  {
    eyebrow: "Gutachten & Inbox",
    icon: MessagesSquare,
    title: "Gutachten-Kennzahlen statt Zettelwirtschaft",
    text: "Schadenhöhe, Wiederbeschaffungswert, Wertminderung und Nutzungsausfall werden je Fall verständlich zusammengefasst. Nachrichten und Status-Updates laufen zentral zusammen, der KI-Telefon-Agent nimmt Anrufe an, wenn Sie im Termin sind – und dokumentiert alles.",
    points: [
      "Gutachten-Kennzahlen automatisch ausgewertet",
      "KI-Telefon-Agent für volle Erreichbarkeit",
      "Automatisierte Status-Kommunikation an Kunde & Partner",
    ],
    image: ASSETS.mockupInbox,
    alt: "Mockup des Posteingangs mit KI-Telefon-Agent im Partner-Dashboard",
    reverse: false,
  },
];

export default function Features() {
  return (
    <section id="funktionen" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F2A341]">
            Im Detail
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Das Partner-Dashboard im Überblick
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Drei Werkzeuge, die zusammen den Verwaltungsaufwand ersetzen.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 sm:gap-28">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              {/* Text */}
              <div
                className={cn("reveal", f.reverse && "lg:order-2")}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#41C2D1]">
                  <f.icon className="h-3.5 w-3.5" />
                  {f.eyebrow}
                </span>
                <h3 className="mt-4 font-display text-2xl font-700 text-white sm:text-3xl">
                  {f.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/70">{f.text}</p>
                <ul className="mt-6 space-y-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-white/80">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B9AAA]/25 text-[#41C2D1]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mockup */}
              <div
                className={cn("reveal relative", f.reverse && "lg:order-1")}
                data-reveal-delay="100"
              >
                <div
                  className={cn(
                    "absolute -inset-5 rounded-[2rem] blur-3xl",
                    f.reverse ? "bg-[#F2A341]/15" : "bg-[#1B9AAA]/15",
                  )}
                  aria-hidden
                />
                <div className="glass-strong relative overflow-hidden rounded-2xl p-2">
                  <img
                    src={f.image}
                    alt={f.alt}
                    className="w-full rounded-xl"
                    loading="lazy"
                    width={1088}
                    height={816}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
