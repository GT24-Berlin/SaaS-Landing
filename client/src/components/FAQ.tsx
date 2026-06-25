/**
 * Lumen Depth — Einwand-Behandlung / FAQ. Accordion im Glass-Stil.
 * Berufsrechtssensibel formuliert (kein "Mandate kaufen").
 */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Gibt es eine lange Vertragsbindung?",
    a: "Nein. Sie starten unverbindlich und können monatlich kündigen. Wir setzen auf Nutzen statt auf Knebelverträge – wenn die Plattform Ihnen keine Zeit spart, sollen Sie nicht gebunden sein.",
  },
  {
    q: "Wie steht es um den Datenschutz?",
    a: "Gutachtery24 ist DSGVO-konform aufgebaut, die Daten werden in der EU gehostet und verschlüsselt übertragen. Sie behalten die Kontrolle über alle Unterlagen in Ihrem geschützten Fallbereich.",
  },
  {
    q: "Lässt sich die Plattform in bestehende Abläufe integrieren?",
    a: "Ja. Der Dreifach-Kalender-Sync verbindet Google, Microsoft und Apple, ohne dass Sie Ihre gewohnten Werkzeuge aufgeben. Das Onboarding dauert Minuten, nicht Wochen.",
  },
  {
    q: "Welche Kosten entstehen?",
    a: "Die Konditionen richten sich nach Ihrem Fallvolumen und Ihrer Region. Sie stellen eine unverbindliche Anfrage, wir schlagen das passende Paket vor – ohne Kreditkarte und ohne Verpflichtung.",
  },
  {
    q: "Wie funktioniert die Kündigung?",
    a: "Unkompliziert und ohne Hürden. Sie kündigen direkt im Portal zum Monatsende; Ihre Daten können Sie vorher exportieren.",
  },
  {
    q: "Sind die Fälle in meiner Region exklusiv?",
    a: "Wir steuern die Partnerverteilung pro Region bewusst, damit die Auslastung für alle Partner planbar bleibt. Die genauen Konditionen für Ihr Gebiet besprechen wir individuell.",
  },
  {
    q: "Für Anwälte: Ist das berufsrechtlich unbedenklich?",
    a: "Gutachtery24 ist eine Organisations- und Infrastruktur-Plattform. Sie vermittelt keine erfolgsabhängigen Honorare, sondern unterstützt Effizienz, Sichtbarkeit und die strukturierte Bearbeitung Ihrer Vorgänge. Berufsrechtliche Vorgaben (z. B. § 49b BRAO) bleiben unberührt.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F2A341]">
            Klartext
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Häufige Fragen
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Was Partner vor dem Start am häufigsten wissen wollen.
          </p>
        </div>

        <div className="reveal mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass overflow-hidden rounded-2xl border-none px-5"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-600 text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-white/70">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
