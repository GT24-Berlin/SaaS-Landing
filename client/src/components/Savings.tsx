/**
 * Lumen Depth — Einsparpotenzial.
 * Visualisiert die Modellrechnung aus den echten Plattform-Daten:
 * administrativer Aufwand je Fall (Minuten) ohne vs. mit Gutachtery24.
 * Werte stammen aus der internen Modellrechnung des Kunden (als solche gekennzeichnet).
 *
 * Style-Anker (Lumen Depth): tiefes Navy, Teal = "Mit Plattform", neutrales Grau-Blau
 * = "Ohne Plattform", Amber nur für die Ergebnis-Prozente. Glass-Panel, weiche Tiefe.
 */
import { useEffect, useRef, useState } from "react";
import { TrendingDown, Clock } from "lucide-react";

type Row = {
  label: string;
  without: number; // Minuten je Fall ohne digitale Plattform
  with: number; // Minuten je Fall mit Gutachtery24
  reduction: number; // Prozent Ersparnis (gerundet, aus Modellrechnung)
};

const ROWS: Row[] = [
  { label: "Terminkoordination Partner/Kunde", without: 35, with: 10, reduction: 71 },
  { label: "Dokumenten-Hin-und-Her (E-Mail/Post/Fax)", without: 25, with: 6, reduction: 76 },
  { label: 'Status-Rückfragen Kunde („Wo ist mein Fall?")', without: 20, with: 4, reduction: 80 },
  { label: "Erinnerungen & No-Show-Quote", without: 15, with: 3, reduction: 80 },
  { label: "Lead-Zuweisung & Fall-Eröffnung", without: 30, with: 2, reduction: 93 },
];

const MAX = 40; // Skalen-Maximum der Modellrechnung (Minuten)
const TOTAL_WITHOUT = 125;
const TOTAL_WITH = 25;

export default function Savings() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setAnimate(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setAnimate(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="einsparung" className="relative py-20 sm:py-28">
      <div className="container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F2A341]">
            Einsparpotenzial
          </span>
          <h2 className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">
            Weniger Verwaltung, messbar
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Was Partner pro Fall an administrativem Aufwand sparen – aufgeschlüsselt
            nach den größten Zeitfressern. Modellrechnung in Minuten je Fall.
          </p>
        </div>

        <div ref={ref} className="reveal mx-auto mt-14 max-w-4xl">
          <div className="glass-strong rounded-3xl p-6 sm:p-10">
            {/* Legend */}
            <div className="mb-8 flex flex-wrap items-center justify-end gap-5 text-xs text-white/60">
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-[#7C8AA5]" />
                Ohne digitale Plattform
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-[#1B9AAA]" />
                Mit Gutachtery24
              </span>
            </div>

            {/* Bars */}
            <div className="space-y-7">
              {ROWS.map((r, i) => (
                <div key={r.label}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-white/85">{r.label}</span>
                    <span className="shrink-0 rounded-full bg-[#F2A341]/15 px-2.5 py-0.5 text-xs font-700 text-[#F2A341]">
                      −{r.reduction}&thinsp;%
                    </span>
                  </div>

                  {/* without */}
                  <div className="h-3 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-[#7C8AA5] transition-[width] duration-1000 ease-out"
                      style={{
                        width: animate ? `${(r.without / MAX) * 100}%` : "0%",
                        transitionDelay: `${i * 110}ms`,
                      }}
                    />
                  </div>
                  {/* with */}
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1B9AAA] to-[#41C2D1] transition-[width] duration-1000 ease-out"
                      style={{
                        width: animate ? `${(r.with / MAX) * 100}%` : "0%",
                        transitionDelay: `${i * 110 + 160}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7C8AA5]/15 text-[#A6B2C7]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-800 text-white">≈ 125 Min</p>
                  <p className="text-xs text-white/55">Aufwand je Fall – ohne Plattform</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B9AAA]/15 text-[#41C2D1]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-800 text-white">≈ 25 Min</p>
                  <p className="text-xs text-white/55">Aufwand je Fall – mit Gutachtery24</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2A341]/15 text-[#F2A341]">
                  <TrendingDown className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-800 text-[#F2A341]">60–90 %</p>
                  <p className="text-xs text-white/55">weniger administrativer Aufwand</p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-white/40">
              Modellrechnung auf Basis typischer Bearbeitungsprozesse. Tatsächliche
              Werte variieren je nach Büro, Fallvolumen und Region.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
