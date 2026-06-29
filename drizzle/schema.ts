import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Partner-Buchungen aus der Buchungsstrecke (/buchung).
 *
 * Bewusst schlank gehalten: wir speichern nur geschäftsrelevante Lead-/
 * Fulfillment-Daten und die Stripe-Referenz-IDs. Beträge, Zahlungsstatus,
 * Kartendaten etc. werden NICHT gespiegelt – diese liegen in Stripe und
 * werden bei Bedarf über die Stripe-API abgefragt.
 */
export const bookings = mysqlTable("bookings", {
  id: int("id").autoincrement().primaryKey(),

  // --- Geschäfts-/Lead-Daten (nicht in Stripe vorhanden) ---
  /** Produktlinie: "partner" (GT24 Partner Plattform) oder "voice" (GT24 Voice). */
  product: mysqlEnum("product", ["partner", "voice"]).notNull(),
  /** Paket-Slug, z. B. "basis" | "pro" | "elite". */
  plan: varchar("plan", { length: 32 }).notNull(),
  /** Partnertyp des Interessenten. */
  partnerType: mysqlEnum("partnerType", [
    "gutachter",
    "anwalt",
    "werkstatt",
    "sonstige",
  ]).notNull(),

  // Kontaktdaten des Interessenten
  companyName: varchar("companyName", { length: 200 }),
  contactName: varchar("contactName", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 64 }),
  region: varchar("region", { length: 120 }),
  message: text("message"),

  /** Status der Buchung im Funnel. */
  status: mysqlEnum("status", [
    "pending",
    "checkout_started",
    "paid",
    "failed",
    "canceled",
  ])
    .default("pending")
    .notNull(),

  // --- Stripe-Referenzen (nur IDs) ---
  stripeCustomerId: varchar("stripeCustomerId", { length: 64 }),
  stripeSessionId: varchar("stripeSessionId", { length: 128 }),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 64 }),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;