/**
 * Bestätigungsseite nach Stripe-Checkout (/buchung/erfolg).
 * - Mit ?session_id=... : Stripe-Status abfragen und bestätigen.
 * - Mit ?lead=1         : Lead-only-Bestätigung (Stripe noch nicht final konfiguriert).
 */
import { useMemo } from "react";
import { Link } from "wouter";
import { CheckCircle2, Loader2, ArrowRight, Mail, LayoutDashboard } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { PORTAL_URL } from "@/lib/site";

const LOGO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/logo-ZgawDHEw5kxVWJn4g8RKhG.webp";

function useQueryParam(key: string): string | null {
  return useMemo(() => {
    if (typeof window === "undefined") return null;
    return new URLSearchParams(window.location.search).get(key);
  }, [key]);
}

export default function BookingSuccess() {
  const sessionId = useQueryParam("session_id");
  const isLead = useQueryParam("lead") === "1";

  const statusQuery = trpc.booking.status.useQuery(
    { sessionId: sessionId ?? "" },
    { enabled: !!sessionId },
  );

  const loading = !!sessionId && statusQuery.isLoading;
  const paid = statusQuery.data?.paid ?? false;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <div className="aurora-bg" aria-hidden>
        <div className="aurora-blob teal" />
        <div className="aurora-blob amber" />
        <div className="aurora-blob teal2" />
      </div>

      <header className="border-b border-white/10">
        <div className="container flex h-20 items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <img src={LOGO} alt="Gutachtery24" className="h-9 w-9 rounded-lg" />
            <span className="font-display text-lg font-bold text-white">
              Gutachtery<span className="text-teal-light">24</span>
            </span>
          </Link>
        </div>
      </header>

      <main className="container flex flex-1 items-center justify-center py-14">
        <div className="glass-strong w-full max-w-xl rounded-3xl p-8 text-center sm:p-12">
          {loading ? (
            <div className="flex flex-col items-center">
              <Loader2 className="h-10 w-10 animate-spin text-teal-light" />
              <p className="mt-4 text-white/70">Zahlung wird bestätigt …</p>
            </div>
          ) : (
            <>
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                style={{ background: "rgba(27,154,170,0.18)" }}
              >
                <CheckCircle2 className="h-9 w-9 text-teal-light" />
              </div>

              <h1 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                {isLead || !sessionId
                  ? "Anfrage erfolgreich übermittelt"
                  : paid
                    ? "Willkommen an Bord!"
                    : "Bestellung eingegangen"}
              </h1>

              <p className="mx-auto mt-3 max-w-md text-white/65">
                {isLead || !sessionId
                  ? "Vielen Dank! Unser Partner-Team meldet sich kurzfristig zur Einrichtung Ihres Zugangs."
                  : paid
                    ? "Ihr Partner-Zugang wird jetzt eingerichtet. Sie erhalten in Kürze eine E-Mail mit den nächsten Schritten."
                    : "Wir haben Ihre Bestellung erhalten und prüfen den Zahlungsstatus. Sie erhalten eine Bestätigung per E-Mail."}
              </p>

              {statusQuery.data?.customerEmail && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70">
                  <Mail className="h-4 w-4 text-teal-light" />
                  {statusQuery.data.customerEmail}
                </p>
              )}

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold font-display"
                >
                  <LayoutDashboard className="h-4 w-4" /> Zum Partner-Portal
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/12"
                >
                  Zur Startseite <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
