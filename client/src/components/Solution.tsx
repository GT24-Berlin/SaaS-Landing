/**
 * Lumen Depth — Solution Reveal. Positionierung + "So einfach funktioniert's" in 3 Schritten.
 */
import { UserPlus, Inbox, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: UserPlus,
    title: "Onboarding in Minuten",
    text: "Profil anlegen, Fachgebiet und Region wählen, Kalender verbinden. Ohne IT-Projekt, ohne Schulung.",
  },
  {
    n: "02",
    icon: Inbox,
    title: "Fall-Zuweisung",
    text: "Sie erhalten vorqualifizierte Fälle, die zu Ihrem Profil passen – inklusive Unfalldaten, Versicherung und Dokumenten im geschützten Fallbereich.",
  },
  {
    n: "03",
    icon: CheckCircle2,
    title: "Abwicklung & Abschluss",
    text: "Termine, Kommunikation und Status laufen automatisiert. Sie bearbeiten, das System erinnert und dokumentiert.",
  },
];

export default function Solution() {
  return (
    <section id="loesung" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B9AAA]">
            Die Lösung
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Ein Betriebssystem für die Schadenabwicklung
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Geschützter Fallbereich, automatisierte Terminkoordination, Dreifach-Kalender-Sync,
            KI-Telefon-Agent und ein Self-Service-Kundenportal – gebündelt in einer
            Oberfläche.
          </p>
        </div>

        {/* Process track */}
        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent lg:block"
            aria-hidden
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="reveal relative"
                data-reveal-delay={i * 90}
              >
                <div className="glass-strong flex flex-col items-start rounded-2xl p-7">
                  <div className="flex w-full items-center justify-between">
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-xl border border-white/15 bg-[#1B9AAA]/20 text-[#41C2D1]">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-800 text-white/15">{s.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-600 text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
