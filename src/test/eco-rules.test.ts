import { describe, expect, it } from "vitest";
import { cappedAmount, findDuplicate, isAccepted, nextTier } from "@/lib/eco-rules";
import { seedReports } from "@/lib/data";
import { places } from "@/lib/data";
import { placePreferenceProbability, trainPlacePreferenceModel } from "@/lib/place-recommender";

const now = Date.parse("2026-11-30T10:00:00Z");

describe("EcoCoins rules", () => {
  it("caps daily earnings at 200", () => {
    const ledger = [{ id: "a", label: "x", amount: 150, at: now - 1000 }];
    expect(cappedAmount(ledger, 120, now)).toBe(50);
  });

  describe("Place preference model", () => {
    it("learns from check-ins and ranks a preferred place above an unrelated low-match place", () => {
      const model = trainPlacePreferenceModel(places, new Set(["sustainable-city"]));
      expect(
        placePreferenceProbability(model, places.find((place) => place.id === "sustainable-city")!),
      ).toBeGreaterThan(
        placePreferenceProbability(model, places.find((place) => place.id === "arabian-tea-house")!),
      );
    });

    it("returns a valid probability for a place with no interaction data", () => {
      const model = trainPlacePreferenceModel(places, new Set());
      const probability = placePreferenceProbability(model, places[0]);
      expect(probability).toBeGreaterThanOrEqual(0);
      expect(probability).toBeLessThanOrEqual(1);
    });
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
