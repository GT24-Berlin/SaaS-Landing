import Stripe from "stripe";

/**
 * Zentraler Stripe-Client. Schlüssel werden automatisch aus den
 * Projekt-Secrets injiziert (STRIPE_SECRET_KEY). Niemals hart kodieren.
 */
const secretKey = process.env.STRIPE_SECRET_KEY ?? "";

export const stripe = new Stripe(secretKey, {
  // apiVersion bewusst nicht gepinnt -> nutzt Account-Default; Stripe mappt
  // ältere Felder automatisch.
  appInfo: { name: "Gutachtery24 Buchung" },
});

export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET ?? "";

export function isStripeConfigured(): boolean {
  return secretKey.startsWith("sk_");
}
