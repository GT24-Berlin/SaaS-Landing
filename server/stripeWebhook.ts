import type { Express, Request, Response } from "express";
import express from "express";
import { stripe, STRIPE_WEBHOOK_SECRET, isStripeConfigured } from "./stripe";
import { getBookingById, updateBooking } from "./db";

/**
 * Registriert den Stripe-Webhook unter /api/stripe/webhook.
 *
 * WICHTIG: Diese Route benötigt den RAW-Body für die Signaturprüfung. Wir
 * hängen daher einen routenspezifischen express.raw()-Parser an, der greift,
 * bevor der globale express.json()-Parser den Body verändert. Da der globale
 * Parser nur auf nicht bereits geparste Bodies wirkt und diese Route ihren
 * eigenen Buffer-Parser mitbringt, bleibt die Signatur intakt.
 */
export function registerStripeWebhook(app: Express): void {
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req: Request, res: Response) => {
      const signature = req.headers["stripe-signature"];

      let event;
      try {
        if (!isStripeConfigured() || !STRIPE_WEBHOOK_SECRET) {
          // Ohne Konfiguration können wir nicht verifizieren – ablehnen.
          return res.status(400).send("Stripe not configured");
        }
        event = stripe.webhooks.constructEvent(
          req.body as Buffer,
          signature as string,
          STRIPE_WEBHOOK_SECRET
        );
      } catch (err) {
        console.error("[Webhook] Signaturprüfung fehlgeschlagen:", err);
        return res.status(400).send(`Webhook Error`);
      }

      // Test-Events der Plattform müssen verifiziert quittiert werden.
      if (event.id.startsWith("evt_test_")) {
        console.log("[Webhook] Test event detected, returning verification response");
        return res.json({ verified: true });
      }

      console.log(
        `[Webhook] ${event.type} | id=${event.id} | ${new Date().toISOString()}`
      );

      try {
        switch (event.type) {
          case "checkout.session.completed": {
            const session = event.data.object as {
              metadata?: Record<string, string>;
              subscription?: string | null;
              customer?: string | null;
            };
            const bookingId = Number(session.metadata?.booking_id);
            if (bookingId) {
              const existing = await getBookingById(bookingId);
              if (existing) {
                await updateBooking(bookingId, {
                  status: "paid",
                  stripeSubscriptionId:
                    typeof session.subscription === "string"
                      ? session.subscription
                      : null,
                  stripeCustomerId:
                    typeof session.customer === "string"
                      ? session.customer
                      : existing.stripeCustomerId,
                });
              }
            }
            break;
          }
          case "checkout.session.expired": {
            const session = event.data.object as {
              metadata?: Record<string, string>;
            };
            const bookingId = Number(session.metadata?.booking_id);
            if (bookingId) {
              await updateBooking(bookingId, { status: "canceled" });
            }
            break;
          }
          default:
            // Andere Events werden bewusst ignoriert.
            break;
        }
      } catch (err) {
        console.error("[Webhook] Verarbeitung fehlgeschlagen:", err);
        // 200 zurückgeben, damit Stripe nicht endlos retried, wenn es ein
        // applikativer Fehler ist; Logging dient der Nachverfolgung.
      }

      return res.json({ received: true });
    }
  );
}
