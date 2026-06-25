/**
 * Lumen Depth — DSGVO Cookie-/Datenschutz-Banner. Datensparsam voreingestellt:
 * nichts wird gesetzt, bevor zugestimmt wird.
 */
import { useEffect, useState } from "react";
import { toast } from "sonner";

const STORAGE_KEY = "g24_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = window.setTimeout(() => setVisible(true), 800);
        return () => window.clearTimeout(t);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (value: "all" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
    toast(
      value === "all"
        ? "Einstellungen gespeichert. Vielen Dank."
        : "Nur essenzielle Cookies aktiv.",
    );
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-5">
      <div className="container">
        <div className="glass-strong mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-white/80">
            Wir verwenden datensparsam Cookies. Essenzielle Cookies sind für den
            Betrieb nötig; weitere setzen wir nur mit Ihrer Einwilligung. Details
            in der <span className="underline">Datenschutzerklärung</span>.
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              onClick={() => decide("essential")}
              className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Nur essenziell
            </button>
            <button
              onClick={() => decide("all")}
              className="btn-glow rounded-full px-5 py-2.5 text-sm font-semibold font-display"
            >
              Akzeptieren
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
