import { describe, expect, test } from "bun:test";
import { Glob } from "bun";
import { CostPlanIntervalType } from "../api";
import {
  monthlyEquivalent,
  subscriptionCycle,
} from "./subscription-cycle";
import { expiryStatus } from "./lease";

const cycle = (interval_type: CostPlanIntervalType, interval_amount = 1) =>
  subscriptionCycle({ interval_type, interval_amount });

describe("subscriptionCycle", () => {
  test("yearly", () => {
    const c = cycle(CostPlanIntervalType.YEAR);
    expect(c.billed).toBe("yearly");
    expect(c.cycleDays).toBe(365);
  });
  test("monthly", () => {
    const c = cycle(CostPlanIntervalType.MONTH);
    expect(c.billed).toBe("monthly");
    expect(c.cycleDays).toBe(30);
  });
  test("three months is custom", () => {
    const c = cycle(CostPlanIntervalType.MONTH, 3);
    expect(c.billed).toBe("custom");
    expect(c.cycleDays).toBe(90);
  });
  test("day", () => {
    const c = cycle(CostPlanIntervalType.DAY);
    expect(c.billed).toBe("daily");
    expect(c.cycleDays).toBe(1);
  });
  test("missing interval falls back to monthly", () => {
    expect(subscriptionCycle({}).billed).toBe("monthly");
  });
  test("yearly with 346 days left is nearly full, not capped by 30 days", () => {
    const expires = new Date(Date.now() + 346 * 86_400_000).toISOString();
    const st = expiryStatus(expires, cycle(CostPlanIntervalType.YEAR).cycleDays);
    expect(st.meterPct).toBeGreaterThan(90);
    expect(st.meterPct).toBeLessThan(100);
  });
});

describe("monthlyEquivalent", () => {
  test("normalises each interval to a month", () => {
    expect(monthlyEquivalent(120, "year")).toBeCloseTo((120 * 30) / 365);
    expect(monthlyEquivalent(30, "month", 3)).toBe(10);
    expect(monthlyEquivalent(1, "day")).toBe(30);
    expect(monthlyEquivalent(1, "hour")).toBeCloseTo(720);
    expect(monthlyEquivalent(5, "month")).toBe(5);
  });
});

const MONTH_LITERAL_ALLOWLIST: Record<string, string> = {
  "src/components/ip-block-card.tsx":
    "IpSpacePricing (GET /api/v1/ip_space, pricing[]) has only prefix_size, price and setup_fee, no interval field; the API prices IP space per month",
  "src/pages/order/ip-space.tsx":
    "IpSpacePricing (GET /api/v1/ip_space, pricing[]) has only prefix_size, price and setup_fee, no interval field; the API prices IP space per month",
  "src/pages/account-subscriptions.tsx":
    "the summary total sums monthlyEquivalent(...) of every active subscription, so the figure is monthly by construction, labelled Total per month",
};

describe("hardcoded month registry", () => {
  test("no interval_type: \"month\" outside the allowlist", async () => {
    const offenders: string[] = [];
    for await (const f of new Glob("src/**/*.{ts,tsx}").scan(".")) {
      if (f.endsWith(".test.ts") || f in MONTH_LITERAL_ALLOWLIST) continue;
      const text = await Bun.file(f).text();
      if (/interval_type:\s*"month"/.test(text)) offenders.push(f);
    }
    expect(offenders).toEqual([]);
  });
  test("allowlist entries still contain the literal", async () => {
    for (const f of Object.keys(MONTH_LITERAL_ALLOWLIST)) {
      expect(await Bun.file(f).text()).toMatch(/interval_type:\s*"month"/);
    }
  });
});
