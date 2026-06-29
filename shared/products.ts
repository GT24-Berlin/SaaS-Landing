/**
 * Zentraler Produktkatalog für GT24 Partner & GT24 Voice.
 *
 * Preise stammen aus der verbindlichen Preistabelle des Kunden.
 * Beträge sind in Cent (EUR) hinterlegt, um Rundungsfehler zu vermeiden.
 *
 * stripePriceId: ECHTE Stripe-Price-IDs hier eintragen, sobald in Stripe
 * angelegt (Format: "price_...."). Solange der Platzhalter "PRICE_ID_..."
 * gesetzt ist, erzeugt der Checkout die Position dynamisch via price_data
 * (Fallback), damit die Strecke sofort testbar bleibt.
 */

export type ProductLine = "partner" | "voice";
export type PlanId = "basis" | "pro" | "elite";

export interface Plan {
  id: PlanId;
  /** Anzeigename inkl. Produktlinie, z. B. "GT24 Partner Pro". */
  name: string;
  /** Monatliche Grundgebühr in Cent (EUR). */
  monthlyAmount: number;
  /** Beschreibender Zusatz zur variablen Vergütung (nur Anzeige). */
  variableLabel: string;
  /** Empfohlenes Paket (Hervorhebung). */
  recommended?: boolean;
  /** Leistungsmerkmale (Anzeige in Karten). */
  features: string[];
  /** Stripe Price ID für die monatliche Grundgebühr (Subscription). */
  stripePriceId: string;
}

export interface Product {
  line: ProductLine;
  name: string;
  tagline: string;
  plans: Plan[];
}

export const PRODUCTS: Record<ProductLine, Product> = {
  partner: {
    line: "partner",
    name: "GT24 Partner",
    tagline:
      "Die Plattform für vorqualifizierte Fälle, Case-Management und Automatisierung.",
    plans: [
      {
        id: "basis",
        name: "GT24 Partner Basis",
        monthlyAmount: 12900,
        variableLabel: "+ 349 € pro Auftrag",
        features: ["1 Nutzer", "1 Kalendersystem", "Standard-Priorität"],
        stripePriceId: "PRICE_ID_PARTNER_BASIS",
      },
      {
        id: "pro",
        name: "GT24 Partner Pro",
        monthlyAmount: 24900,
        variableLabel: "+ 299 € pro Auftrag",
        recommended: true,
        features: [
          "Bis 5 Nutzer",
          "Alle Kalendersysteme",
          "Priorität Mittelklasse",
          "Analytics-Dashboard",
        ],
        stripePriceId: "PRICE_ID_PARTNER_PRO",
      },
      {
        id: "elite",
        name: "GT24 Partner Elite",
        monthlyAmount: 44900,
        variableLabel: "+ 249 € pro Auftrag",
        features: [
          "Unbegrenzt Nutzer",
          "Eigenes Branding",
          "API-Zugang",
          "Top-Priorität Oberklasse",
        ],
        stripePriceId: "PRICE_ID_PARTNER_ELITE",
      },
    ],
  },
  voice: {
    line: "voice",
    name: "GT24 Voice",
    tagline:
      "Der KI-Telefon-Agent: erreichbar im Termin, qualifiziert vor und bucht im Call.",
    plans: [
      {
        id: "basis",
        name: "GT24 Voice Basis",
        monthlyAmount: 21900,
        variableLabel: "200 Freiminuten, danach 0,39 €/Min.",
        features: ["Basis-Sprachmodell", "Standard-Begrüßung", "Anrufprotokoll"],
        stripePriceId: "PRICE_ID_VOICE_BASIS",
      },
      {
        id: "pro",
        name: "GT24 Voice Pro",
        monthlyAmount: 37900,
        variableLabel: "700 Freiminuten, danach 0,25 €/Min.",
        recommended: true,
        features: [
          "Eigene Wissensbasis",
          "Terminbuchung im Call",
          "Conversion-Tracking",
        ],
        stripePriceId: "PRICE_ID_VOICE_PRO",
      },
      {
        id: "elite",
        name: "GT24 Voice Elite",
        monthlyAmount: 64900,
        variableLabel: "2.000 Freiminuten, danach 0,18 €/Min.",
        features: ["White-Label", "API-Integration", "Dediziertes Onboarding"],
        stripePriceId: "PRICE_ID_VOICE_ELITE",
      },
    ],
  },
};

/** Hilfsfunktion: Plan nachschlagen. */
export function findPlan(product: ProductLine, plan: PlanId): Plan | undefined {
  return PRODUCTS[product]?.plans.find((p) => p.id === plan);
}

/** Prüft, ob für einen Plan eine echte Stripe-Price-ID hinterlegt ist. */
export function hasRealPriceId(plan: Plan): boolean {
  return plan.stripePriceId.startsWith("price_");
}

/** Formatiert einen Cent-Betrag als deutsche EUR-Anzeige (ohne Nachkommastellen bei glatten Beträgen). */
export function formatEUR(amountInCent: number): string {
  const euros = amountInCent / 100;
  return euros.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}
