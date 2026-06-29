// Central site configuration for Gutachtery24 landing page

// Internal booking funnel (new). Primary CTAs point here now.
export const BOOKING_URL = "/buchung";

// External software preview / partner portal (opens in new tab from secondary CTA).
export const PORTAL_URL =
  "https://portal.gutachtery24.de/?utm_source=landingpage&utm_medium=cta&utm_campaign=partner";

export const ASSETS = {
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/logo-ZgawDHEw5kxVWJn4g8RKhG.webp",
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/hero-visual-v2-g3UMW3XRq73j6Q89XTUhYk.webp",
  mockupCases:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/mockup-cases-v2-6edTsNFDtUj7RhMZPCvuVK.webp",
  mockupCalendar:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/mockup-calendar-v2-Y7KAbMwijWXcia8uCnUFAg.webp",
  mockupInbox:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/mockup-inbox-v2-isrQG2sJExZthDgjJw5t9d.webp",
  avatar1:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/avatar-1-jh6L99AqxfU3ZQRu2avAtV.webp",
  avatar2:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/avatar-2-o4y58jacjsvb24KnsUWLDs.webp",
  avatar3:
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663029769262/3G47pHbTPZVGy9jB3MH6tt/avatar-3-8GMNiRmeDHAVqHEpNoi9ZU.webp",
};

// Partner logos: normalized monochrome (off-white, transparent bg) + original color for hover reveal.
export type PartnerLogo = {
  name: string;
  mono: string;
  color: string;
  /** relative optical scale to balance very different aspect ratios in the row */
  scale?: number;
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "Unfallprofis",
    mono: "/manus-storage/mono_unfallprofis_8dd20515.png",
    color: "/manus-storage/color_unfallprofis_3e64e86b.png",
    scale: 1,
  },
  {
    name: "advosoft Kanzleisoftware",
    mono: "/manus-storage/mono_advosoft_b02c3e98.png",
    color: "/manus-storage/color_advosoft_c3135f2f.png",
    scale: 1,
  },
  {
    name: "rechtsanwälte reuterkiez",
    mono: "/manus-storage/mono_reuterkiez_cc276061.png",
    color: "/manus-storage/color_reuterkiez_e6fe5cd6.png",
    scale: 1.05,
  },
  {
    name: "UNFALLPROFI24",
    mono: "/manus-storage/mono_unfallprofi24_6ff6594b.png",
    color: "/manus-storage/color_unfallprofi24_d7f3a6a0.png",
    scale: 1.05,
  },
];

// ---------------------------------------------------------------------------
// Pricing data (verbindlich – aus echten Preistabellen, nicht erfinden)
// ---------------------------------------------------------------------------

export type ProductLine = "partner" | "voice";
export type PartnerType = "gutachter" | "anwalt" | "werkstatt";
export type Tier = "basis" | "pro" | "elite";

export interface PackagePlan {
  id: Tier;
  name: string;
  recommended?: boolean;
  /** Grundgebühr in EUR / Monat */
  monthly: number;
  /** Anzeigetext der variablen Komponente (für Nicht-Anwälte bei Partner) */
  variableLabel: string;
  /** Anzeige für Anwälte (Compliance) – ersetzt variableLabel */
  complianceLabel?: string;
  /** Stripe Price-IDs als Platzhalter */
  stripeBasePriceId: string;
  stripeMeteredPriceId: string;
  features: string[];
}

export const PARTNER_PLANS: PackagePlan[] = [
  {
    id: "basis",
    name: "GT24 Partner Basis",
    monthly: 129,
    variableLabel: "+ 349 € pro Auftrag",
    complianceLabel: "Fallzuweisung im Rahmen der Flatrate enthalten",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_PARTNER_BASIS_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_PARTNER_BASIS_METERED]]",
    features: [
      "1 Nutzer",
      "1 Kalendersystem",
      "Termin-Erinnerungen & Status-Updates",
      "Standard-Priorität",
      "Support: E-Mail, 24 h",
    ],
  },
  {
    id: "pro",
    name: "GT24 Partner Pro",
    recommended: true,
    monthly: 249,
    variableLabel: "+ 299 € pro Auftrag",
    complianceLabel: "Fallzuweisung im Rahmen der Flatrate enthalten",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_PARTNER_PRO_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_PARTNER_PRO_METERED]]",
    features: [
      "Bis 5 Nutzer",
      "Google + Microsoft + Apple CalDAV",
      "Alle 12 Automatisierungs-Workflows",
      "Analytics-Dashboard",
      "Priorität: Standard + Mittelklasse",
      "Support: Telefon + E-Mail, 4 h",
    ],
  },
  {
    id: "elite",
    name: "GT24 Partner Elite",
    monthly: 449,
    variableLabel: "+ 249 € pro Auftrag",
    complianceLabel: "Fallzuweisung im Rahmen der Flatrate enthalten",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_PARTNER_ELITE_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_PARTNER_ELITE_METERED]]",
    features: [
      "Unbegrenzt Nutzer, mehrere Standorte",
      "Alle Kalender, Multi-Standort",
      "Alle 12 Workflows + individuelle Konfiguration",
      "Grafana-Live-KPI-Dashboard",
      "Eigenes Branding & API-Zugang",
      "Priorität: Mittelklasse + Oberklasse",
      "Account Manager, individuelles SLA",
    ],
  },
];

export const VOICE_PLANS: PackagePlan[] = [
  {
    id: "basis",
    name: "GT24 Voice Basis",
    monthly: 219,
    variableLabel: "200 Freiminuten, danach 0,39 €/Min.",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_VOICE_BASIS_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_VOICE_BASIS_METERED]]",
    features: [
      "Basis-Sprachmodell",
      "Standard-Begrüßung",
      "Anrufprotokoll",
    ],
  },
  {
    id: "pro",
    name: "GT24 Voice Pro",
    recommended: true,
    monthly: 379,
    variableLabel: "700 Freiminuten, danach 0,25 €/Min.",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_VOICE_PRO_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_VOICE_PRO_METERED]]",
    features: [
      "Eigene Wissensbasis",
      "Terminbuchung im Call",
      "Conversion-Tracking",
    ],
  },
  {
    id: "elite",
    name: "GT24 Voice Elite",
    monthly: 649,
    variableLabel: "2.000 Freiminuten, danach 0,18 €/Min.",
    stripeBasePriceId: "[[STRIPE_PRICE_ID_VOICE_ELITE_BASE]]",
    stripeMeteredPriceId: "[[STRIPE_PRICE_ID_VOICE_ELITE_METERED]]",
    features: [
      "White-Label",
      "API-Integration",
      "Dediziertes Onboarding",
    ],
  },
];

export const PARTNER_TYPES: { id: PartnerType; label: string; needsArea: boolean }[] = [
  { id: "gutachter", label: "Kfz-Gutachter", needsArea: true },
  { id: "anwalt", label: "Verkehrsrechtsanwalt", needsArea: false },
  { id: "werkstatt", label: "Werkstatt", needsArea: true },
];
