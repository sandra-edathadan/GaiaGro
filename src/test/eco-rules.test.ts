import { describe, expect, it } from "vitest";
import { cappedAmount, findDuplicate, isAccepted, nextTier } from "@/lib/eco-rules";
import { seedReports } from "@/lib/data";

const now = Date.parse("2026-11-30T10:00:00Z");

describe("EcoCoins rules", () => {
  it("caps daily earnings at 200", () => {
    const ledger = [{ id: "a", label: "x", amount: 150, at: now - 1000 }];
    expect(cappedAmount(ledger, 120, now)).toBe(50);
  });
  it("spending does not count toward the daily cap", () => {
    const ledger = [{ id: "a", label: "x", amount: -100, at: now }];
    expect(cappedAmount(ledger, 120, now)).toBe(120);
  });
  it("only accepted reports (in progress or resolved) earn coins", () => {
    expect(isAccepted("Submitted")).toBe(false);
    expect(isAccepted("Rejected")).toBe(false);
    expect(isAccepted("In progress")).toBe(true);
  });
  it("suggests upvoting an open same-category report nearby", () => {
    expect(findDuplicate(seedReports, "pavement", { lat: 25.2551, lng: 55.3051 })?.id).toBe("CW-1041");
    expect(findDuplicate(seedReports, "leak", { lat: 25.2551, lng: 55.3051 })).toBeUndefined();
  });
  it("finds the next reward tier", () => {
    expect(nextTier(140, [100, 250, 500])).toBe(250);
  });
});
