/**
 * Lumen Depth — USP & Value-Proposition. 5 Pflicht-USPs als Glass-Karten im Bento-Grid
 * + quantifizierte Nutzenaussage als Highlight.
 */
import { Target, CalendarClock, BellRing, Bot, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const USPS = [
  {
    icon: Target,
    title: "Abschlussreife Fälle statt Leads",
    text: "Sie erhalten vorqualifizierte Fälle mit echtem Bearbeitungsbedarf – keine anonymen Adressen, die Sie selbst nachtelefonieren müssen.",
    span: "lg:col-span-2",
    accent: "amber" as const,
  },
  {
    icon: CalendarClock,
    title: "Dreifach-Kalender-Sync",
    text: "Google, Microsoft und Apple in Echtzeit verbunden. Keine Doppelbuchungen mehr.",
    span: "",
    accent: "teal" as const,
  },
  {
    icon: BellRing,
    title: "Automatische Erinnerungen & Status-Updates",
    text: "Fristen, Termine und Statusänderungen werden automatisch kommuniziert – an Sie und an den Kunden.",
    span: "",
    accent: "teal" as const,
  },
  {
    icon: Bot,
    title: "KI-Telefon-Agent",
    text: "Erreichbar, auch wenn Sie im Termin sind. Der Agent nimmt an, qualifiziert vor und dokumentiert.",
    span: "",
    accent: "teal" as const,
  },
  {
    icon: BarChart3,
    title: "Volle Transparenz im Live-Dashboard",
    text: "Auslastung, Reaktionszeiten und Fallverlauf in Echtzeit. Sie steuern auf Basis von Zahlen, nicht von Bauchgefühl.",
    span: "lg:col-span-2",
    accent: "amber" as const,
  },
];

export default function USP() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F2A341]">
            Ihr Vorteil
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Warum Partner mit Gutachtery24 arbeiten
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Fünf Bausteine, die Verwaltung reduzieren und Ihre Fachzeit dorthin
            lenken, wo sie zählt.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {USPS.map((u, i) => (
            <div
              key={u.title}
              className={cn(
                "reveal glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1",
                u.span,
              )}
              data-reveal-delay={(i % 3) * 70}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl border border-white/10",
                  u.accent === "amber"
                    ? "bg-[#F2A341]/15 text-[#F2A341]"
                    : "bg-[#1B9AAA]/15 text-[#41C2D1]",
                )}
              >
                <u.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-600 text-white">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{u.text}</p>
            </div>
          ))}
        </div>

        {/* Quantified highlight – echte Modellrechnung */}
        <div className="reveal mt-8">
          <div className="glass-strong flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1B9AAA]/15 to-[#F2A341]/15 px-6 py-10 text-center">
            <p className="font-display text-4xl font-800 text-white sm:text-5xl">
              bis zu <span className="text-gradient">60–90 %</span>
            </p>
            <p className="max-w-xl text-base text-white/75">
              weniger administrativer Aufwand pro Fall – von durchschnittlich
              ca. 125 Minuten auf ca. 25 Minuten je Fall, weil Terminkoordination,
              Dokumentenaustausch und Status-Updates automatisiert laufen.
              <span className="ml-1 text-white/45">(Modellrechnung)</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
