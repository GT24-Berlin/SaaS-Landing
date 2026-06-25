/**
 * Lumen Depth — Problem-Agitation (Pain). 4 bildhafte Pain-Points mit Icons.
 */
import { PhoneCall, CalendarX, FileWarning, Clock } from "lucide-react";

const PAINS = [
  {
    icon: PhoneCall,
    title: "Das Telefon steht nie still",
    text: "Statusanfragen, Terminabsprachen, Rückrufe – jeder Anruf reißt Sie aus dem eigentlichen Fall.",
  },
  {
    icon: CalendarX,
    title: "Termine von Hand jonglieren",
    text: "Drei Kalender, ein Notizzettel, ständige Doppelbuchungen. Koordination kostet Stunden pro Woche.",
  },
  {
    icon: FileWarning,
    title: "Dokumente per E-Mail & Fax",
    text: "Unterlagen verteilen sich über Postfächer und Ordner. Wer hat welche Version? Niemand weiß es sicher.",
  },
  {
    icon: Clock,
    title: "Unklare Auftragslage",
    text: "Anonyme Leads ohne Substanz, lange Funkstille, dann alles auf einmal. Planbarkeit sieht anders aus.",
  },
];

export default function Problem() {
  return (
    <section id="probleme" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F2A341]">
            Der Alltag
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Sie sind Fachexperte – kein Sachbearbeiter
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Trotzdem verschlingt die Verwaltung jeden Tag wertvolle Zeit. Diese
            vier Bremsen kennt fast jeder in der Schadenabwicklung:
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((p, i) => (
            <div
              key={p.title}
              className="reveal glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
              data-reveal-delay={i * 70}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#F2A341]/15 text-[#F2A341]">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-600 text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
