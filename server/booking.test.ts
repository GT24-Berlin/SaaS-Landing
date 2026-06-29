import { describe, expect, it } from "vitest";
import {
  PRODUCTS,
  findPlan,
  hasRealPriceId,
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

describe("hasRealPriceId", () => {
  const base: Plan = {
    id: "pro",
    name: "Test",
    monthlyAmount: 1000,
    variableLabel: "",
    features: [],
    stripePriceId: "PRICE_ID_PARTNER_PRO",
  };

  it("treats placeholder ids as not real (triggers dynamic price_data fallback)", () => {
    expect(hasRealPriceId(base)).toBe(false);
  });

  it("recognises real stripe price ids", () => {
    expect(hasRealPriceId({ ...base, stripePriceId: "price_123abc" })).toBe(true);
  });

  it("all seeded plans currently use placeholders", () => {
    const all = [...PRODUCTS.partner.plans, ...PRODUCTS.voice.plans];
    expect(all.every((p) => !hasRealPriceId(p))).toBe(true);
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
