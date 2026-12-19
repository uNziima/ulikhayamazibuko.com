import { describe, expect, it } from "vitest";
import { addOns, biggerBuilds, careTracks, formatRand, packages } from "@/content/services";

describe("formatRand", () => {
  it("formats single prices and ranges the way the site writes them", () => {
    expect(formatRand(500)).toBe("R500");
    expect(formatRand(10500)).toBe("R10,500");
    expect(formatRand({ from: 800, to: 1500 })).toBe("R800 to R1,500");
  });
});

describe("price data", () => {
  it("lists packages from cheapest to most expensive", () => {
    const prices = packages.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("has care plans that cost more as they include more", () => {
    for (const track of careTracks) {
      for (let i = 1; i < track.plans.length; i++) {
        const [a, b] = [track.plans[i - 1], track.plans[i]];
        expect(b.price).toBeGreaterThan(a.price);
        expect(b.minutes).toBeGreaterThan(a.minutes);
        expect(b.covers).toBeGreaterThanOrEqual(a.covers);
        expect(b.replyHours).toBeLessThanOrEqual(a.replyHours);
      }
      for (const plan of track.plans) expect(plan.covers).toBeLessThanOrEqual(track.coverList.length);
    }
  });

  it("never lists a range that runs backwards", () => {
    for (const item of [...addOns, ...biggerBuilds]) {
      if (typeof item.price !== "number") expect(item.price.to).toBeGreaterThan(item.price.from);
    }
  });
});
