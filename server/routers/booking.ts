import { z } from "zod";
import type Stripe from "stripe";
import { publicProcedure, router } from "../_core/trpc";
import { createBooking, getBookingById, updateBooking } from "../db";
import { stripe, isStripeConfigured } from "../stripe";
import { PRODUCTS, findPlan, resolveStripePriceId } from "@shared/products";

const productEnum = z.enum(["partner", "voice"]);
const planEnum = z.enum(["basis", "pro", "elite"]);
const partnerTypeEnum = z.enum(["gutachter", "anwalt", "werkstatt", "sonstige"]);

const checkoutInput = z.object({
  product: productEnum,
  plan: planEnum,
  partnerType: partnerTypeEnum,
  companyName: z.string().max(200).optional(),
  contactName: z.string().min(2).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(64).optional(),
  region: z.string().max(120).optional(),
  message: z.string().max(2000).optional(),
  origin: z.string().url(),
});

export const bookingRouter = router({
  /** Liefert den Produktkatalog für die Buchungsstrecke. */
  catalog: publicProcedure.query(() => PRODUCTS),

  /** Erstellt eine Buchung + Stripe-Checkout-Session und liefert die URL zurück. */
  createCheckout: publicProcedure
    .input(checkoutInput)
    .mutation(async ({ input }) => {
      const plan = findPlan(input.product, input.plan);
      if (!plan) {
        throw new Error("Ungültiges Paket ausgewählt.");
      }

      // 1) Lead/Booking als pending speichern (immer, auch ohne Stripe).
      const bookingId = await createBooking({
        product: input.product,
        plan: input.plan,
        partnerType: input.partnerType,
        companyName: input.companyName ?? null,
        contactName: input.contactName,
        email: input.email,
        phone: input.phone ?? null,
        region: input.region ?? null,
        message: input.message ?? null,
        status: "pending",
      });

      // 2) Wenn Stripe nicht konfiguriert ist: Lead trotzdem angenommen.
      if (!isStripeConfigured()) {
        return {
          mode: "lead_only" as const,
          bookingId,
          checkoutUrl: null,
        };
      }

      // 3) Line item: echte Price-ID aus Env/Katalog nutzen, sonst dynamisch
      //    (price_data) als Fallback, damit die Strecke ohne Konfiguration testbar bleibt.
      const resolvedPriceId = resolveStripePriceId(
        input.product,
        input.plan,
        process.env,
      );
      const lineItem: Stripe.Checkout.SessionCreateParams.LineItem =
        resolvedPriceId
          ? { price: resolvedPriceId, quantity: 1 }
          : {
              quantity: 1,
              price_data: {
                currency: "eur",
                product_data: {
                  name: `${plan.name} – monatliche Grundgebühr`,
                  description: plan.variableLabel,
                },
                unit_amount: plan.monthlyAmount,
                recurring: { interval: "month" },
              },
            };

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [lineItem],
        customer_email: input.email,
        allow_promotion_codes: true,
        client_reference_id: bookingId ? bookingId.toString() : undefined,
        metadata: {
          booking_id: bookingId ? bookingId.toString() : "",
          product: input.product,
          plan: input.plan,
          partner_type: input.partnerType,
          customer_email: input.email,
          customer_name: input.contactName,
          company: input.companyName ?? "",
        },
        subscription_data: {
          metadata: {
            booking_id: bookingId ? bookingId.toString() : "",
            product: input.product,
            plan: input.plan,
          },
        },
        success_url: `${input.origin}/buchung/erfolg?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${input.origin}/buchung?abbruch=1`,
      });

      if (bookingId) {
        await updateBooking(bookingId, {
          status: "checkout_started",
          stripeSessionId: session.id,
          stripeCustomerId:
            typeof session.customer === "string" ? session.customer : null,
        });
      }

      return {
        mode: "checkout" as const,
        bookingId,
        checkoutUrl: session.url,
      };
    }),

  /** Status einer Buchung nach Rückkehr vom Checkout abfragen. */
  status: publicProcedure
    .input(z.object({ sessionId: z.string().min(3) }))
    .query(async ({ input }) => {
      if (!isStripeConfigured()) {
        return { paid: false, configured: false as const };
      }
      const session = await stripe.checkout.sessions.retrieve(input.sessionId);
      const paid =
        session.payment_status === "paid" || session.status === "complete";

      // Booking-Status nachziehen (idempotent).
      const bookingId = session.metadata?.booking_id;
      if (paid && bookingId) {
        const id = Number(bookingId);
        const existing = await getBookingById(id);
        if (existing && existing.status !== "paid") {
          await updateBooking(id, {
            status: "paid",
            stripeSubscriptionId:
              typeof session.subscription === "string"
                ? session.subscription
                : null,
            stripeCustomerId:
              typeof session.customer === "string" ? session.customer : null,
          });
        }
      }

      return {
        configured: true as const,
        paid,
        customerEmail: session.customer_details?.email ?? null,
        product: session.metadata?.product ?? null,
        plan: session.metadata?.plan ?? null,
      };
    }),
});
