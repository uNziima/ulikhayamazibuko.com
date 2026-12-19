import { packages, type Package } from "@/content/services";

// The "Which package fits?" helper. Kept apart from the page so the rules can
// be unit tested and can never quietly drift from what the page shows.

export const fitQuestions = [
  { id: "pages", question: "How many pages do you need?", options: ["Just one", "6 to 8", "9 or more"] },
  { id: "booking", question: "Should customers book or request quotes on the site?", options: ["No, calls and WhatsApp are enough", "Yes"] },
  { id: "budget", question: "What budget do you have for the build?", options: ["Under R5,000", "R5,000 to R9,000", "R9,000 or more"] },
] as const;

/** One answer per question: the index of the chosen option, or null if not answered yet. */
export type FitAnswers = [pages: number | null, booking: number | null, budget: number | null];

export type FitResult = {
  pkg: Package;
  reason: string;
  /** True when the package that fits costs more than the budget picked */
  overBudget: boolean;
};

const reasons: Record<Package["id"], string> = {
  landing: "One focused page is enough to get people calling and messaging you.",
  professional: "You need room for your services, gallery and reviews, styled to your brand.",
  business: "You need more pages, local SEO and a way for customers to book or request quotes.",
};

/**
 * Recommends the package that covers what the business needs. Budget never
 * pushes the recommendation down to a package that can't do the job; it only
 * flags when the right package costs more than the budget picked.
 */
export function recommendPackage([pages, booking, budget]: FitAnswers): FitResult | null {
  if (pages === null || booking === null || budget === null) return null;
  const need = Math.max(pages, booking === 1 ? 2 : 0);
  const pkg = packages[need];
  return { pkg, reason: reasons[pkg.id], overBudget: budget < need };
}
