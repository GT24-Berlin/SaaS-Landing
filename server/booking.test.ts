import { describe, expect, it } from "vitest";
import {
  PRODUCTS,
  findPlan,
  hasRealPriceId,
  isRealPriceId,
  priceEnvKey,
  resolveStripePriceId,
  formatEUR,
  type Plan,
} from "../shared/products";

describe("products catalog", () => {
  it("exposes both product lines with three plans each", () => {
    expect(Object.keys(PRODUCTS)).toEqual(["partner", "voice"]);
    expect(PRODUCTS.partner.plans).toHaveLength(3);
    expect(PRODUCTS.voice.plans).toHaveLength(3);
  });

  it("matches the customer's binding price table (monthly base fees)", () => {
    expect(findPlan("partner", "basis")?.monthlyAmount).toBe(12900);
    expect(findPlan("partner", "pro")?.monthlyAmount).toBe(24900);
    expect(findPlan("partner", "elite")?.monthlyAmount).toBe(44900);
    expect(findPlan("voice", "basis")?.monthlyAmount).toBe(21900);
    expect(findPlan("voice", "pro")?.monthlyAmount).toBe(37900);
    expect(findPlan("voice", "elite")?.monthlyAmount).toBe(64900);
  });

  it("marks exactly one recommended plan per product line", () => {
    expect(PRODUCTS.partner.plans.filter((p) => p.recommended)).toHaveLength(1);
    expect(PRODUCTS.voice.plans.filter((p) => p.recommended)).toHaveLength(1);
    expect(findPlan("partner", "pro")?.recommended).toBe(true);
    expect(findPlan("voice", "pro")?.recommended).toBe(true);
  });

  it("returns undefined for an unknown plan", () => {
    // @ts-expect-error testing invalid input on purpose
    expect(findPlan("partner", "ultimate")).toBeUndefined();
  });
});

describe("isRealPriceId / hasRealPriceId", () => {
  const base: Plan = {
    id: "pro",
    name: "Test",
    monthlyAmount: 1000,
    variableLabel: "",
    features: [],
    stripePriceId: "",
  };

  it("treats empty/placeholder ids as not real (triggers dynamic price_data fallback)", () => {
    expect(hasRealPriceId(base)).toBe(false);
    expect(isRealPriceId("")).toBe(false);
    expect(isRealPriceId(undefined)).toBe(false);
    expect(isRealPriceId("PRICE_ID_PARTNER_PRO")).toBe(false);
  });

  it("recognises real stripe price ids", () => {
    expect(hasRealPriceId({ ...base, stripePriceId: "price_123abc" })).toBe(true);
    expect(isRealPriceId("price_123abc")).toBe(true);
  });

  it("seeded plans ship without hardcoded price ids (env is source of truth)", () => {
    const all = [...PRODUCTS.partner.plans, ...PRODUCTS.voice.plans];
    expect(all.every((p) => !hasRealPriceId(p))).toBe(true);
  });
});

describe("resolveStripePriceId (env-backed)", () => {
  it("builds the documented env key convention", () => {
    expect(priceEnvKey("partner", "pro")).toBe("STRIPE_PRICE_PARTNER_PRO");
    expect(priceEnvKey("voice", "elite")).toBe("STRIPE_PRICE_VOICE_ELITE");
  });

  it("prefers a valid env price id", () => {
    const env = { STRIPE_PRICE_PARTNER_PRO: "price_live_pro" };
    expect(resolveStripePriceId("partner", "pro", env)).toBe("price_live_pro");
  });

  it("ignores invalid env values and falls back to undefined when catalog is empty", () => {
    const env = { STRIPE_PRICE_PARTNER_PRO: "not_a_price" };
    expect(resolveStripePriceId("partner", "pro", env)).toBeUndefined();
  });

  it("returns undefined without env so the checkout uses the price_data fallback", () => {
    expect(resolveStripePriceId("voice", "basis", {})).toBeUndefined();
  });
});

describe("formatEUR", () => {
  it("formats whole euro amounts without decimals", () => {
    // Non-breaking space is used by Intl in de-DE before the currency symbol.
    expect(formatEUR(24900).replace(/\u00a0/g, " ")).toBe("249 €");
  });

  it("formats fractional amounts with two decimals", () => {
    expect(formatEUR(24999).replace(/\u00a0/g, " ")).toBe("249,99 €");
  });
});
