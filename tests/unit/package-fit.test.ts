import { describe, expect, it } from "vitest";
import { packages } from "@/content/services";
import { fitQuestions, recommendPackage, type FitAnswers } from "@/lib/package-fit";

describe("recommendPackage", () => {
  it("waits until all three questions are answered", () => {
    expect(recommendPackage([null, null, null])).toBeNull();
    expect(recommendPackage([0, 0, null])).toBeNull();
    expect(recommendPackage([null, 1, 2])).toBeNull();
  });

  it("recommends by pages when no booking is needed", () => {
    expect(recommendPackage([0, 0, 2])?.pkg.id).toBe("landing");
    expect(recommendPackage([1, 0, 2])?.pkg.id).toBe("professional");
    expect(recommendPackage([2, 0, 2])?.pkg.id).toBe("business");
  });

  it("always recommends Business when customers book or request quotes", () => {
    for (const pages of [0, 1, 2]) expect(recommendPackage([pages, 1, 2])?.pkg.id).toBe("business");
  });

  it("never steps down to a cheaper package because of budget", () => {
    const fit = recommendPackage([1, 1, 0]);
    expect(fit?.pkg.id).toBe("business");
    expect(fit?.overBudget).toBe(true);
  });

  it("only flags over budget when the budget picked is below the package", () => {
    expect(recommendPackage([1, 0, 1])?.overBudget).toBe(false);
    expect(recommendPackage([1, 0, 2])?.overBudget).toBe(false);
    expect(recommendPackage([0, 0, 0])?.overBudget).toBe(false);
  });

  it("gives an answer for every possible combination", () => {
    const [p, b, g] = fitQuestions.map((q) => q.options.length);
    for (let i = 0; i < p; i++)
      for (let j = 0; j < b; j++)
        for (let k = 0; k < g; k++) {
          const fit = recommendPackage([i, j, k] as FitAnswers);
          expect(packages).toContain(fit?.pkg);
          expect(fit?.reason.length).toBeGreaterThan(10);
        }
  });
});
