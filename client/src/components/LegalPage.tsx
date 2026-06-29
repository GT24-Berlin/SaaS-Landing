/**
 * Wiederverwendbare Hülle für Rechtstext-Unterseiten (Impressum, Datenschutz, AGB).
 * Design: "Lumen Depth" Liquid Glass, konsistent zu Landingpage & Buchungsstrecke.
 */
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { ASSETS } from "@/lib/site";

export default function LegalPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="aurora-bg" aria-hidden>
        <div className="aurora-blob teal" />
        <div className="aurora-blob amber" />
        <div className="aurora-blob teal2" />
      </div>

      <header className="border-b border-white/10">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img src={ASSETS.logo} alt="Gutachtery24" className="h-9 w-9 rounded-lg" />
            <span className="font-display text-lg font-bold text-white">
              Gutachtery<span className="text-[#1B9AAA]">24</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
        </div>
      </header>

      <main className="container py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm text-white/60">{subtitle}</p>
          )}

          <div className="legal-prose glass mt-8 rounded-3xl p-6 sm:p-8 lg:p-10">
            {children}
          </div>

          <p className="mt-6 text-center text-xs text-white/40">
            Stand: {new Date().toLocaleDateString("de-DE")} · Diese Seite ist eine
            strukturierte Vorlage. Mit <span className="text-amber-300">[[…]]</span>{" "}
            markierte Felder müssen vor Veröffentlichung durch rechtlich geprüfte
            Angaben ersetzt werden.
          </p>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-col items-center justify-between gap-3 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Gutachtery24. Alle Rechte vorbehalten.</p>
          <nav className="flex gap-4">
            <Link href="/impressum" className="transition-colors hover:text-white">Impressum</Link>
            <Link href="/datenschutz" className="transition-colors hover:text-white">Datenschutz</Link>
            <Link href="/agb" className="transition-colors hover:text-white">AGB</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
